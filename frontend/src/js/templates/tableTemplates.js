/**
 * Шаблоны для генерации HTML
 * @module templates/tableTemplates
 */

/**
 * Генерирует HTML для строки таблицы студента
 * @param {Object} student - Данные студента
 * @returns {string} HTML строки
 */
export function generateStudentRowTemplate(student) {
    return `
        <tr>
            <td>${student.firstName || ''}</td>
            <td>${student.surname || ''}</td>
            <td>${student.address || ''}</td>
            <td>${student.age || ''}</td>
            <td>
                <button class="btn-edit" data-id="${student.id}">Edit</button>
                <button class="btn-delete" data-id="${student.id}">Delete</button>
            </td>
        </tr>
    `;
}

/**
 * Генерирует HTML для пустой таблицы
 * @returns {string} HTML пустой таблицы
 */
export function generateEmptyTableTemplate() {
    return `
        <tr>
            <td colspan="5" style="text-align: center; padding: 20px;">
                Пусто
            </td>
        </tr>
    `;
}