// api.js — модуль для виконання HTTP-запитів та безпечного парсингу JSON
const DEFAULT_API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Завантажує список користувачів із вказаного API та парсить JSON.
 * @param {string} url - Адреса кінцевої точки API
 * @returns {Promise<Array<Object>>} Масив об'єктів користувачів
 */
export async function fetchUsers(url = DEFAULT_API_URL) {
  let response;
  try {
    response = await fetch(url);
  } catch (networkError) {
    throw new Error(`Помилка мережі при підключенні до сервера: ${networkError.message}`);
  }

  if (!response.ok) {
    throw new Error(`Помилка HTTP: сервер повернув статус ${response.status} (${response.statusText})`);
  }

  // Читаємо відповідь як текст і виконуємо явний JSON.parse для точного перехоплення невалідного JSON
  const rawText = await response.text();
  try {
    const parsedData = JSON.parse(rawText);
    if (!Array.isArray(parsedData)) {
      throw new Error('Очікувався масив користувачів, але отримано інший формат даних.');
    }
    return parsedData;
  } catch (parseError) {
    throw new Error(`Помилка парсингу невалідного JSON: ${parseError.message}`);
  }
}