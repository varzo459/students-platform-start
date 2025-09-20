import { Notification } from '../components/notification.js';

/**
 * Помощники для обработки ошибок
 * @module helpers/errorHelpers
 */

/**
 * Показывает уведомление об ошибке
 * @param {string} title - Заголовок ошибки
 * @param {string} subtitle - Описание ошибки
 */
export function showErrorNotification(title, subtitle) {
    new Notification({
        variant: 'error',
        title,
        subtitle
    });
}

/**
 * Показывает уведомление об успехе
 * @param {string} title - Заголовок
 * @param {string} subtitle - Описание
 */
export function showSuccessNotification(title, subtitle) {
    new Notification({
        variant: 'success',
        title,
        subtitle
    });
}