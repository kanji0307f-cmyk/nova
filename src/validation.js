/*jslint long*/

// Ключ ошибки совпадает с именем поля в форме.
function validate(data) {
    const errors = {};
    if (typeof data.name !== "string" || !data.name.trim() || data.name.length > 80) {
        errors.name = "Введите имя (до 80 символов).";
    }
    if (typeof data.phone !== "string" || !(/^\+?[0-9() \-]{7,25}$/).test(data.phone) || !(/^\d{7,15}$/).test(data.phone.replace(/\D/g, ""))) {
        errors.phone = "Введите номер из 7–15 цифр с кодом города или страны.";
    }
    if (typeof data.email !== "string" || data.email.length > 254 || !(/^[^\s@]+@[^\s@]+\.[^\s@.]+$/).test(data.email)) {
        errors.email = "Проверьте почту, например name@example.com.";
    }
    if (typeof data.task !== "string" || !data.task.trim() || data.task.length > 2000) {
        errors.task = "Опишите задачу (до 2000 символов).";
    }
    if (data.consent !== true) {
        errors.consent = "Подтвердите согласие на обработку данных.";
    }
    return errors;
}
export {validate};
