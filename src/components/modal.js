/*jslint browser, long, unordered, variable*/
import {onMounted, onUnmounted, ref, watch} from "vue";
import {useRoute, useRouter} from "vue-router";
import ContactForm from "./ContactForm.vue";
import {useContactStore} from "../stores/contact.js";

function setup() {
    const store = useContactStore();
    const router = useRouter();
    const route = useRoute();
    const modal = ref(null);
    let frame;

    function close() {
        if (window.history.state && window.history.state.novaDialog) {
            router.back();
        } else {
            const query = {...route.query};
            delete query.dialog;
            router.replace({query, hash: route.hash});
        }
    }
    function outside(event) {
        const box = modal.value.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
            close();
        }
    }

    // На каждом кадре меняем размер, положение и прозрачность окна.
    function animate(open) {
        const el = modal.value;
        const initial = store.progress;
        const target = Number(open);
        const duration = (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? 1
            : 300
        );
        const origin = store.lastTrigger || {x: window.innerWidth / 2, y: window.innerHeight / 2};
        const start = window.performance.now();
        window.cancelAnimationFrame(frame);
        if (open && !el.open) {
            el.showModal();
        }
        function tick(now) {
            const time = Math.min(1, Math.max(0, (now - start) / duration));
            const left = (1 - time) ** 3;
            store.progress = initial * left + target * (1 - left);
            const offset = 1 - store.progress;
            const x = offset * (origin.x - window.innerWidth / 2);
            const y = offset * (origin.y - window.innerHeight / 2);
            el.style.opacity = String(store.progress);
            el.style.transform = `translate(${x}px, ${y}px) scale(${1 - offset * 0.78})`;
            if (time < 1) {
                frame = window.requestAnimationFrame(tick);
            } else if (!open) {
                el.close();
            }
        }
        tick(start);
    }
    // «Назад» убирает ?dialog=contact, и окно закрывается.
    function sync() {
        store.isOpen = route.query.dialog === "contact";
        if (store.isOpen || modal.value.open) {
            animate(store.isOpen);
        }
    }
    onMounted(sync);
    watch(function () {
        return route.query.dialog;
    }, sync);
    onUnmounted(function () {
        window.cancelAnimationFrame(frame);
    });
    return {modal, close, outside};
}
const options = {components: {ContactForm}, setup};
export {options};
