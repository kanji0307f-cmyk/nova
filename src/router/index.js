/*jslint browser*/
import {createRouter, createWebHistory} from "vue-router";
import App from "../App.vue";

// На GitHub Pages путь включает имя репозитория, например /NOVA/.
const router = createRouter({
    history: createWebHistory(window.location.pathname),
    routes: [{component: App, path: "/"}],
    scrollBehavior: function (to, from, saved) {
        if (to.query.dialog || from.query.dialog) {
            return false;
        }
        if (saved) {
            return saved;
        }
        if (to.hash && document.getElementById(to.hash.slice(1))) {
            return {el: to.hash};
        }
        return false;
    }
});
export {router};
