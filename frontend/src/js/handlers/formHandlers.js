import { createStudent, updateStudent } from '../api/studentsApi.js';
import { showSuccessNotification } from '../helpers/errorHelpers.js';

/**
 * Обработчики для форм
 * @module handlers/formHandlers
 */

/**
 * Обработчик отправки формы студента
 * @param {Event} event - Событие отправки формы
 */
export async function handleStudentFormSubmit(event) {
    event.preventDefault();

    // Получаем данные из формы
    const formData = new FormData(event.target);
    const studentData = {
        firstName: formData.get('firstName'),
        surname: formData.get('surname'),
        address: formData.get('address'),
    // Преобразуем строку в число
        age: parseInt(formData.get('age'))
    };

    try {
    // Проверяем, редактируем ли мы существующего студента
        const editingId = event.target.dataset.editingId;
        
        if (editingId) {
    // Редактирование студента
            await updateStudent(editingId, studentData);
            showSuccessNotification('Успешно', 'Данные студента обновлены');
        } else {
    // Создание студента
            await createStudent(studentData);
            showSuccessNotification('Успешно', 'Студент успешно создан');
        }
    // Очищаем форму
        if (window.clearForm) window.clearForm();
    // Перезагружаем список студентов    
        if (window.loadAndRenderStudents) await window.loadAndRenderStudents();
        
    } catch (error) {

    }
}