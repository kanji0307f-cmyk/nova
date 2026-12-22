<template>
    <!-- .prevent отменяет перезагрузку страницы при отправке. -->
    <form class="contact-form" novalidate @submit.prevent="send" :aria-busy="store.isSubmitting">
        <label v-for="field in fields" :key="field.key">
            {{ field.title }}
            <input
                v-if="field.type"
                v-model.trim="store.form[field.key]"
                :name="field.key"
                :autocomplete="field.autocomplete"
                :type="field.type"
                :maxlength="field.max"
                :placeholder="field.placeholder"
                required
                :disabled="store.isSubmitting"
                :aria-invalid="!!errors[field.key]"
            />
            <textarea
                v-else
                v-model.trim="store.form.task"
                name="task"
                :placeholder="field.placeholder"
                required
                maxlength="2000"
                :disabled="store.isSubmitting"
                :aria-invalid="!!errors.task"
            ></textarea>
            <span v-if="errors[field.key]" class="field-error">{{ errors[field.key] }}</span>
        </label>
        <label class="check-line"
            ><input
                v-model="store.form.consent"
                type="checkbox"
                name="consent"
                required
                :aria-invalid="!!errors.consent"
                :disabled="store.isSubmitting"
            />
            Согласен на обработку персональных данных</label
        >
        <span v-if="errors.consent" class="field-error">{{ errors.consent }}</span>
        <small>Черновик сохраняется в этом браузере до успешной отправки.</small>
        <button class="btn" type="submit" :disabled="store.isSubmitting">
            <span v-if="store.isSubmitting" class="spinner" aria-hidden="true"></span>
            {{
                store.isSubmitting
                    ? "Отправляем…"
                    : store.status === "error"
                      ? "Отправить ещё раз"
                      : "Отправить заявку"
            }}
        </button>
        <p v-if="store.status === 'error'" class="form-message form-message--error" role="alert">
            Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.
        </p>
        <p v-if="store.status === 'success'" class="form-message form-message--success" role="status">
            Заявка отправлена. Спасибо!
        </p>
    </form>
</template>
<script>
import {options} from "./form.js";
export default {...options};
</script>
