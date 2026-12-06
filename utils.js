// utils.js — модуль для фільтрації та сортування JSON-даних

/**
 * Фільтрує масив користувачів за назвою міста (без урахування регістру).
 * Якщо місто не вказано, повертає вихідний масив без змін.
 * @param {Array<Object>} users - Масив користувачів
 * @param {string} city - Назва міста (наприклад, "Gwenborough")
 * @returns {Array<Object>} Відфільтрований масив користувачів
 */
export function filterUsersByCity(users, city) {
  if (!Array.isArray(users)) return [];
  if (!city || city.trim() === '') return [...users];

  const targetCity = city.trim().toLowerCase();
  return users.filter(user => {
    const userCity = user?.address?.city;
    return typeof userCity === 'string' && userCity.toLowerCase() === targetCity;
  });
}

/**
 * Сортує копію масиву користувачів за полем name в алфавітному порядку.
 * @param {Array<Object>} users - Масив користувачів
 * @param {'asc'|'desc'} order - Напрямок сортування ('asc' або 'desc')
 * @returns {Array<Object>} Новий відсортований масив
 */
export function sortUsersByName(users, order = 'asc') {
  if (!Array.isArray(users)) return [];

  return [...users].sort((a, b) => {
    const nameA = a?.name ?? '';
    const nameB = b?.name ?? '';
    const comparison = nameA.localeCompare(nameB, 'en', { sensitivity: 'base' });
    return order === 'desc' ? -comparison : comparison;
  });
}