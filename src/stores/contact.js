/*jslint browser, long, unordered, variable*/
import {defineStore} from "pinia";
import {computed, ref, watch} from "vue";
import {validate} from "../validation.js";

const storageKey = "nova-contact-draft";
const formcarryEndpoint = "https://formcarry.com/s/9ILF3v01OxM";

function blank() {
    return {name: "", email: "", phone: "", task: "", consent: false};
}

function restore() {
    const fields = blank();
    try {
        const saved = JSON.parse(window.localStorage.getItem(storageKey));
        ["name", "email", "phone", "task"].forEach(function (key) {
            if (saved && typeof saved[key] === "string") {
                fields[key] = saved[key];
            }
        });
    } catch {
        return fields;
    }
    return fields;
}

// Обе формы используют одни и те же поля и статус отправки в Pinia.
const useContactStore = defineStore("contact", function () {
    const form = ref(restore());
    const status = ref("idle");
    const lastTrigger = ref(null);
    const progress = ref(0);
    const isOpen = ref(false);
    const errors = computed(function () {
        return validate(form.value);
    });
    const isSubmitting = computed(function () {
        return status.value === "loading";
    });
    // В браузере храним только черновик, без галочки согласия.
    watch(form, function (data) {
        const {name, phone, email, task} = data;
        if (status.value === "success" || status.value === "error") {
            status.value = "idle";
        }
        try {
            if (name || phone || email || task) {
                window.localStorage.setItem(storageKey, JSON.stringify({name, phone, email, task}));
            } else {
                window.localStorage.removeItem(storageKey);
            }
        } catch {
            return;
        }
    }, {deep: true, flush: "sync"});

    async function submit(endpoint) {
        if (isSubmitting.value) {
            return;
        }
        if (Object.keys(errors.value).length > 0) {
            status.value = "invalid";
            return;
        }
        status.value = "loading";
        try {
            const data = new window.URLSearchParams({
                fullname: form.value.name,
                email: form.value.email,
                phone: form.value.phone,
                organization: "",
                message: form.value.task,
                consent: "on"
            });
            const response = await window.fetch(endpoint || formcarryEndpoint, {
                method: "POST",
                headers: {Accept: "application/json"},
                body: data,
                signal: window.AbortSignal.timeout(15000)
            });
            if (!response.ok) {
                status.value = "error";
                return;
            }
            // Одного HTTP 200 мало: Formcarry должен подтвердить приём заявки.
            const answer = await response.json();
            if (answer.code !== 200 || answer.status === "error") {
                status.value = "error";
                return;
            }
            form.value = blank();
            status.value = "success";
        } catch {
            status.value = "error";
        }
    }
    return {form, errors, status, isSubmitting, submit, isOpen, lastTrigger, progress};
});
export {useContactStore};
