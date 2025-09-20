import { getAllStudents } from './api/studentsApi.js';
import { renderStudentsTable } from './components/tableComponent.js';
import { handleStudentFormSubmit } from './handlers/formHandlers.js';
import { populateFormForEdit, clearForm } from './helpers/formHelpers.js';

/**
 * Главный модуль приложения
 * @module mainApp
 */

/**
 * Загружает и отображает список студентов
 */
export async function loadAndRenderStudents() {
    try {
        const students = await getAllStudents();
        renderStudentsTable(students, populateFormForEdit);
    } catch (error) {
        // Ошибка обрабатывается в getAllStudents
    }
}

/**
 * Инициализирует приложение
 */
export function initApp() {
    // Загружаем студентов при загрузке страницы
    loadAndRenderStudents();

    // Обработчик отправки формы
    const form = document.getElementById('studentForm');
    if (form) {
        form.addEventListener('submit', handleStudentFormSubmit);
    }

    // Делаем функции доступными глобально для обработчиков
    window.clearForm = clearForm;
    window.loadAndRenderStudents = loadAndRenderStudents;
}