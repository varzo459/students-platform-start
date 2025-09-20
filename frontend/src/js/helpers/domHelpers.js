/**
 * Помощники для работы с DOM
 * @module helpers/domHelpers
 */

/**
 * Создает элемент с заданными свойствами
 * @param {string} tagName - Тег элемента
 * @param {Object} options - Опции элемента
 * @returns {HTMLElement} Созданный элемент
 */
export function createElement(tagName, options = {}) {
    const element = document.createElement(tagName);
    
    Object.entries(options).forEach(([key, value]) => {
        if (key === 'class') {
            element.className = value;
        } else if (key === 'text') {
            element.textContent = value;
        } else if (key === 'html') {
            element.innerHTML = value;
        } else if (key.startsWith('on')) {
            element.addEventListener(key.slice(2).toLowerCase(), value);
        } else {
            element.setAttribute(key, value);
        }
    });
    
    return element;
}

/**
 * Очищает содержимое элемента
 * @param {HTMLElement} element - Элемент для очистки
 */
export function clearElement(element) {
    element.innerHTML = '';
}

/**
 * Показывает или скрывает элемент
 * @param {HTMLElement} element - Элемент
 * @param {boolean} isVisible - Видимость
 */
export function toggleVisibility(element, isVisible) {
    element.style.display = isVisible ? '' : 'none';
}