/**
 * Помощники для работы с формами
 * @module helpers/formHelpers
 */

/**
 * Заполняет форму данными студента для редактирования
 * @param {Object} student - Данные студента
 */
export function populateFormForEdit(student) {
    document.getElementById('firstName').value = student.firstName || '';
    document.getElementById('surname').value = student.surname || '';
    document.getElementById('address').value = student.address || '';
    document.getElementById('age').value = student.age || '';
    
    // Сохраняем ID редактируемого студента в data-атрибут формы
    const form = document.getElementById('studentForm');
    if (form) {
        form.dataset.editingId = student.id;
        
        // Меняем текст кнопки на "Обновить"
        const submitButton = form.querySelector('button');
        if (submitButton) {
            submitButton.textContent = 'Обновить';
        }
    }
}

/**
 * Очищает форму и сбрасывает состояние редактирования
 */
export function clearForm() {
    const form = document.getElementById('studentForm');
    if (form) {
        form.reset();
        delete form.dataset.editingId;
        
        // Возвращаем текст кнопки к исходному состоянию
        const submitButton = form.querySelector('button');
        if (submitButton) {
            submitButton.textContent = 'Submit';
        }
    }
}