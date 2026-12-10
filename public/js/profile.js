document.addEventListener('DOMContentLoaded', async () => {
  const greeting = document.getElementById('user-greeting');
  const userInfo = document.getElementById('user-info');
  const authError = document.getElementById('auth-error');
  const emailSpan = document.getElementById('user-email');
  const roleSpan = document.getElementById('user-role');
  const logoutBtn = document.getElementById('logout-btn');

  try {
    const response = await fetch('/api/profile');
    
    if (response.ok) {
      const data = await response.json();
      greeting.textContent = `Привет, ${data.name}!`;
      emailSpan.textContent = data.email;
      roleSpan.textContent = data.role === 'admin' ? 'Администратор' : 'Пользователь';
      
      userInfo.style.display = 'block';
    } else {
      greeting.style.display = 'none';
      authError.style.display = 'block';
    }
  } catch (error) {
    console.error('Ошибка:', error);
    greeting.textContent = 'Ошибка загрузки данных';
  }

   if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      window.location.href = '/api/logout';
    });
  }
});