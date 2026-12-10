document.addEventListener('DOMContentLoaded', () => {
  const registerForm = document.getElementById('register-form');

  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault(); 

      const name = document.getElementById('reg-name').value;
      const email = document.getElementById('reg-email').value;
      const pass = document.getElementById('reg-pass');
      const confirm = document.getElementById('reg-pass-confirm');

      if (pass.value !== confirm.value) {
        confirm.setCustomValidity('Пароли не совпадают');
        confirm.reportValidity();
        return;
      } else {
        confirm.setCustomValidity('');
      }

      try {
        const response = await fetch('/api/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            password: pass.value
          })
        });

        const data = await response.json();

        if (response.ok) {
          alert(data.message);
          registerForm.reset(); 
        } else {
          alert('Ошибка: ' + data.error);
        }
      } catch (error) {
        console.error('Ошибка отправки:', error);
        alert('Ошибка соединения с сервером');
      }
    });
  }

  const loginForm = document.querySelector('.auth-form:not(#register-form)');
  
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const email = document.getElementById('login-email').value;
      const password = document.getElementById('login-pass').value;

      try {
        const response = await fetch('/api/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (response.ok) {
          alert(data.message);
          window.location.href = '/profile.html'; 
        } else {
          alert('Ошибка: ' + data.error);
        }
      } catch (error) {
        alert('Ошибка соединения с сервером');
      }
    });
  }

  const contactForm = document.querySelector('.main-form');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;

      try {
        const response = await fetch('/api/feedback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, phone, subject, message })
        });

        const data = await response.json();

        if (response.ok) {
          alert(data.message);
          contactForm.reset();
        } else {
          alert('Ошибка: ' + data.error);
        }
      } catch (error) {
        alert('Ошибка соединения с сервером');
      }
    });
  }
});
