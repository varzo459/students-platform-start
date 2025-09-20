import { generateStudentRowTemplate, generateEmptyTableTemplate } from '../templates/tableTemplates.js';
import { handleDeleteStudent, handleEditStudent } from '../handlers/tableHandlers.js';

/**
 * Компонент таблицы студентов
 * @module components/tableComponent
 */

/**
 * Рендерит таблицу студентов
 * @param {Array} students - Массив студентов
 * @param {Function} onEdit - Callback для редактирования
 */
export function renderStudentsTable(students, onEdit) {
    const tbody = document.querySelector('#studentTable tbody');
    if (!tbody) return;
    
    tbody.innerHTML = '';

    if (!students || students.length === 0) {
        tbody.innerHTML = generateEmptyTableTemplate();
        return;
    }

    students.forEach(student => {
        tbody.innerHTML += generateStudentRowTemplate(student);
    });

    // Добавляем обработчики
    addTableEventListeners(students, onEdit);
}

/**
 * Добавляет обработчики событий для таблицы
 * @param {Array} students - Массив студентов
 * @param {Function} onEdit - Callback для редактирования
 */
function addTableEventListeners(students, onEdit) {
    document.querySelectorAll('.btn-delete').forEach(button => {
        button.addEventListener('click', handleDeleteStudent);
    });

    document.querySelectorAll('.btn-edit').forEach(button => {
        button.addEventListener('click', (event) => 
            handleEditStudent(event, students, onEdit)
        );
    });
}