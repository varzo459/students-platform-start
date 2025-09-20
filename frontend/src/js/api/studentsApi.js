import { API_BASE_URL, API_HEADERS } from '../constants/apiConstants.js';
import { showErrorNotification } from '../helpers/errorHelpers.js';

/**
 * API для работы со студентами
 * @module api/studentsApi
 */

/**
 * Получает список всех студентов
 * @returns {Promise<Array>} Массив студентов
 */
export async function getAllStudents() {
    try {
        // Отправляем GET запрос на сервер
        const response = await fetch(API_BASE_URL);
        // Проверяем статус ответа
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        showErrorNotification('Ошибка загрузки', 'Не удалось загрузить список студентов');
        throw error;
    }
}

/**
 * Создает нового студента
 * @param {Object} studentData - Данные студента
 * @returns {Promise<Object>} Созданный студент
 */
export async function createStudent(studentData) {
    try {
        // Отправляем POST запрос
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: API_HEADERS,
        // Преобразуем объект в JSON строку
            body: JSON.stringify(studentData)
        });

        // Проверяем успешность запроса
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        showErrorNotification('Ошибка создания', 'Не удалось создать студента');
        throw error;
    }
}

/**
 * Обновляет данные студента
 * @param {string} id - ID студента
 * @param {Object} studentData - Новые данные
 * @returns {Promise<Object>} Обновленный студент
 */
export async function updateStudent(id, studentData) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: API_HEADERS,
            body: JSON.stringify(studentData)
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        return await response.json();
    } catch (error) {
        showErrorNotification('Ошибка обновления', 'Не удалось обновить студента');
        throw error;
    }
}

/**
 * Удаляет студента
 * @param {string} id - ID студента
 * @returns {Promise<void>}
 */
export async function deleteStudent(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    } catch (error) {
        showErrorNotification('Ошибка удаления', 'Не удалось удалить студента');
        throw error;
    }
}