<template>
    <dialog
        ref="modal"
        class="modal-card"
        aria-labelledby="contact-title"
        @cancel.prevent="close"
        @click.self="outside"
    >
        <button type="button" class="modal-close" aria-label="Закрыть форму" @click="close">×</button>
        <h2 id="contact-title">Связь с нами</h2>
        <!-- В окне и внизу страницы используется одна и та же форма. -->
        <ContactForm />
    </dialog>
</template>
<script>
import {options} from "./modal.js";
export default {...options};
</script>
