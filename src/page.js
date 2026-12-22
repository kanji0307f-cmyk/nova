/*jslint browser, unordered, long, variable*/
import {animate} from "motion";
import {onMounted, onUnmounted, ref} from "vue";
import {useRoute, useRouter} from "vue-router";
import {useContactStore} from "./stores/contact.js";
import ContactForm from "./components/ContactForm.vue";
import ContactModal from "./components/ContactModal.vue";
import content from "./content.js";

function setup() {
    const store = useContactStore();
    const router = useRouter();
    const route = useRoute();
    const wide = window.matchMedia("(min-width: 960px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = ref(wide.matches);
    const header = ref(null);
    const menu = ref(null);
    const toggle = ref(null);
    const movie = ref(null);
    const paused = ref(false);
    const menuOpen = ref(false);
    const openSubmenu = ref("");
    const reviewIndex = ref(0);
    let animation;

    function enter(name) {
        openSubmenu.value = name;
    }
    function leave(name) {
        if (openSubmenu.value === name) {
            enter("");
        }
    }
    function blurMenu(event) {
        if (desktop.value && !event.currentTarget.contains(event.relatedTarget)) {
            enter("");
        }
    }
    function toggleSubmenu(name, event) {
        if (desktop.value && event.detail && event.pointerType === "mouse") {
            enter(name);
            return;
        }
        if (openSubmenu.value === name) {
            enter("");
            return;
        }
        enter(name);
    }

    // При повторном нажатии прерываем предыдущую анимацию Motion.
    function toggleMenu() {
        const open = !menuOpen.value;
        const panel = menu.value;
        if (animation) {
            animation.cancel();
        }
        menuOpen.value = open;
        panel.style.visibility = "visible";
        animation = animate(panel, {
            opacity: (
                open
                ? [0, 1]
                : [1, 0]
            ),
            transform: (
                open
                ? ["translateY(24px)", "translateY(0)"]
                : ["translateY(0)", "translateY(24px)"]
            )
        }, {
            duration: (
                reduced.matches
                ? 0
                : 0.24
            )
        });
        animation.then(function () {
            if (menuOpen.value === open) {
                panel.removeAttribute("style");
                if (!open) {
                    enter("");
                }
            }
        });
    }
    function closeMenu() {
        if (menuOpen.value) {
            toggleMenu();
        } else {
            enter("");
        }
    }
    function escapeMenu() {
        if (menuOpen.value) {
            toggle.value.focus();
        }
        closeMenu();
    }
    function resize() {
        if (animation) {
            animation.cancel();
        }
        menu.value.removeAttribute("style");
        desktop.value = wide.matches;
        menuOpen.value = false;
        enter("");
    }
    function outside(event) {
        if (!header.value.contains(event.target)) {
            closeMenu();
        }
    }
    function openContact(event) {
        const box = event.currentTarget.getBoundingClientRect();
        closeMenu();
        // Окно появляется из центра нажатой кнопки.
        store.lastTrigger = {x: box.left + box.width / 2, y: box.top + box.height / 2};
        router.push({query: {...route.query, dialog: "contact"}, hash: route.hash, state: {novaDialog: true}});
    }
    function nextReview() {
        // Остаток от деления возвращает нас к первому отзыву после последнего.
        reviewIndex.value = (reviewIndex.value + 1) % content.reviews.length;
    }
    function previousReview() {
        const count = content.reviews.length;
        reviewIndex.value = (reviewIndex.value + count - 1) % count;
    }
    function toggleVideo() {
        if (movie.value.paused) {
            movie.value.play();
        } else {
            movie.value.pause();
        }
    }
    onMounted(function () {
        if (reduced.matches) {
            movie.value.autoplay = false;
            movie.value.pause();
        }
        paused.value = movie.value.paused;
        wide.addEventListener("change", resize);
        document.addEventListener("pointerdown", outside);
    });
    onUnmounted(function () {
        wide.removeEventListener("change", resize);
        document.removeEventListener("pointerdown", outside);
    });
    return {
        ...content, menu, header, toggle, desktop, menuOpen, openSubmenu,
        enter, leave, blurMenu, toggleMenu, toggleSubmenu, closeMenu, escapeMenu,
        openContact, reviewIndex, nextReview, previousReview, movie, paused, toggleVideo,
        video: "./assets/video.mp4"
    };
}
const options = {components: {ContactForm, ContactModal}, setup};
export {options};
