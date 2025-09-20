import { deleteStudent } from '../api/studentsApi.js';
import { showSuccessNotification } from '../helpers/errorHelpers.js';

/**
 * Обработчики для таблицы студентов
 * @module handlers/tableHandlers
 */

/**
 * Обработчик удаления студента
 * @param {Event} event - Событие клика
 */
export async function handleDeleteStudent(event) {
    const id = event.target.dataset.id;
    if (!id) return;

    if (confirm('Вы уверены, что хотите удалить этого студента?')) {
        try {
            await deleteStudent(id);
            if (window.loadAndRenderStudents) await window.loadAndRenderStudents();
            showSuccessNotification('Успешно', 'Студент успешно удален');
        } catch (error) {
            
        }
    }
}

/**
 * Обработчик редактирования студента
 * @param {Event} event - Событие клика
 * @param {Array} students - Массив студентов
 * @param {Function} onEdit - Callback для редактирования
 */
export function handleEditStudent(event, students, onEdit) {
    const id = event.target.dataset.id;
    if (!id) return;

    const student = students.find(s => s.id === id);
    if (student && onEdit) {
        onEdit(student);
    }
}