import assert from "node:assert/strict";
import {afterEach, beforeEach, test} from "node:test";
import {createPinia, setActivePinia} from "pinia";
import {useContactStore} from "../src/stores/contact.js";

const draftKey = "nova-contact-draft";
const example = {
    name: "Тест", phone: "+7 000 000-00-00", email: "test@example.com",
    task: "Сайт & приложение + дизайн", consent: true
};
let store;
let saved;
let requests;
let reply;

beforeEach(() => {
    saved = new Map();
    requests = [];
    reply = Response.json({code: 200, status: "success"});
    globalThis.window = {
        URLSearchParams, AbortSignal,
        localStorage: {
            getItem: key => saved.get(key) ?? null,
            setItem: (key, value) => saved.set(key, value),
            removeItem: key => saved.delete(key)
        },
        fetch: async (url, options) => {
            requests.push(new Request(url, options));
            return reply;
        }
    };
    setActivePinia(createPinia());
    store = useContactStore();
    Object.assign(store.form, example);
});

afterEach(() => {
    store.$dispose();
    delete globalThis.window;
});

test("Без согласия запрос не уходит", async () => {
    store.form.consent = false;
    await store.submit();
    assert.equal(store.status, "invalid");
    assert.equal(requests.length, 0);
});

test("Один POST в Formcarry, кодировка полей и очистка после подтверждения", async () => {
    const pending = store.submit();
    assert.equal(store.isSubmitting, true);
    assert.ok(saved.has(draftKey));
    await Promise.all([pending, store.submit()]);
    assert.equal(requests.length, 1);
    const [request] = requests;
    assert.equal(request.url, "https://formcarry.com/s/9ILF3v01OxM");
    assert.equal(request.method, "POST");
    assert.equal(request.headers.get("accept"), "application/json");
    assert.match(request.headers.get("content-type"), /^application\/x-www-form-urlencoded/);
    assert.deepEqual(Object.fromEntries(await request.formData()), {
        fullname: example.name, phone: example.phone, email: example.email,
        organization: "", message: example.task, consent: "on"
    });
    assert.equal(store.status, "success");
    assert.equal(store.isSubmitting, false);
    assert.equal(saved.has(draftKey), false);
    assert.equal(store.form.name, "");
});

test("Ошибки сохраняют черновик и допускают повторную отправку", async () => {
    for (reply of [new Response(null, {status: 503}), new Response("not JSON"),
        Response.json({code: 422}), Response.json({code: 200, status: "error"})]) {
        await store.submit();
        assert.equal(store.status, "error");
        assert.equal(store.isSubmitting, false);
        assert.equal(JSON.parse(saved.get(draftKey)).task, example.task);
    }
    reply = Response.json({code: 200});
    await store.submit();
    assert.equal(store.status, "success");
});
