/*jslint long, unordered*/
import {computed, nextTick} from "vue";
import {useContactStore} from "../stores/contact.js";

const fields = [
    {key: "name", title: "Имя", type: "text", autocomplete: "name", max: 80, placeholder: "Ваше имя"},
    {key: "phone", title: "Телефон", type: "tel", autocomplete: "tel", max: 25, placeholder: "+7 000 000-00-00"},
    {key: "email", title: "Электронная почта", type: "email", autocomplete: "email", max: 254, placeholder: "name@example.com"},
    {key: "task", title: "Задача", placeholder: "Что хотите запустить?"}
];
const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
function setup() {
    const store = useContactStore();
    const errors = computed(function () {
        if (store.status === "invalid") {
            return store.errors;
        }
        return {};
    });
    async function send(event) {
        const element = event.currentTarget;
        await store.submit(endpoint);
        if (store.status === "invalid") {
            // Ждём, пока Vue отметит ошибочные поля в разметке.
            await nextTick();
            element.querySelector("[aria-invalid=true]").focus();
        }
    }
    return {store, fields, errors, send};
}
const options = {setup};
export {options};
