// main.js — головний модуль додатку (імпорт модулів, робота з DOM, обробка помилок)
import { fetchUsers } from './api.js';
import { filterUsersByCity, sortUsersByName } from './utils.js';

const usersListEl = document.getElementById('usersList');
const statusEl = document.getElementById('status');
const cityFilterEl = document.getElementById('cityFilter');
const sortOrderEl = document.getElementById('sortOrder');
const reloadBtnEl = document.getElementById('reloadBtn');

let cachedUsers = [];

/**
 * Відображає відфільтрований та відсортований список користувачів у <ul> і консолі.
 */
function renderUsers() {
  const selectedCity = cityFilterEl.value;
  const selectedOrder = sortOrderEl.value;

  const filtered = filterUsersByCity(cachedUsers, selectedCity);
  const processed = sortUsersByName(filtered, selectedOrder);

  console.log(`Фільтр міста: "${selectedCity || 'Усі'}", сортування: ${selectedOrder}`);
  console.table(processed.map(u => ({
    ID: u.id,
    Name: u.name,
    City: u.address?.city,
    Email: u.email
  })));

  usersListEl.innerHTML = '';

  if (processed.length === 0) {
    statusEl.textContent = 'За вказаними критеріями користувачів не знайдено.';
    statusEl.className = '';
    return;
  }

  statusEl.textContent = `Знайдено користувачів: ${processed.length}`;
  statusEl.className = '';

  processed.forEach(user => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${user.name}</strong> (@${user.username})<br>
      Місто: <b>${user.address?.city ?? 'Не вказано'}</b> | Email: ${user.email}
    `;
    usersListEl.appendChild(li);
  });
}

/**
 * Ініціалізує завантаження даних із API та перехоплює можливі помилки.
 */
async function loadAndDisplayUsers() {
  statusEl.textContent = 'Завантаження даних із сервера...';
  statusEl.className = '';
  usersListEl.innerHTML = '';

  try {
    cachedUsers = await fetchUsers();
    console.log('Успішно завантажено користувачів:', cachedUsers.length);
    renderUsers();
  } catch (error) {
    console.error('Критична помилка під час виконання запиту:', error);
    statusEl.textContent = error.message;
    statusEl.className = 'error';
  }
}

// Обробники подій інтерфейсу
cityFilterEl.addEventListener('change', renderUsers);
sortOrderEl.addEventListener('change', renderUsers);
reloadBtnEl.addEventListener('click', loadAndDisplayUsers);

// Перший запуск при завантаженні сторінки
loadAndDisplayUsers();