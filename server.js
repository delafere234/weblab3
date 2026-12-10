const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 3000;

const User = require('./models/User');
const Category = require('./models/Category');
const Feedback = require('./models/Feedback');
const Service = require('./models/Service');
const UserAction = require('./models/UserAction');

mongoose.connect('mongodb://localhost:27017/vet_clinic_db')
  .then(() => console.log('База данных MongoDB подключена!'))
  .catch(err => console.error('Ошибка подключения к БД:', err));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'super_secret_vet_key',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false }
}));

app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    const newUser = new User({ name, email, password_hash });
    await newUser.save();

    res.status(201).json({ message: 'Пользователь успешно зарегистрирован!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка сервера при регистрации' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: 'Неверный email или пароль' });
    }

    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(400).json({ error: 'Неверный email или пароль' });
    }

    req.session.userId = user._id;
    await UserAction.create({
      user_id: user._id,
      action: 'login',
      page: 'contracts.html'
    });
    req.session.role = user.role;
    
    user.last_login = Date.now();
    await user.save();

    res.json({ message: 'Вы успешно вошли!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка сервера при входе' });
  }
});
function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Не авторизован' });
  }
  next();
}

app.get('/api/profile', requireAuth, async (req, res) => {
  try {
    const user = await User.findById(req.session.userId);
    if (!user) return res.status(404).json({ error: 'Пользователь не найден' });
    
    res.json({ name: user.name, email: user.email, role: user.role });
  } catch (error) {
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});

app.get('/api/logout', (req, res) => {
  const userId = req.session.userId;

  req.session.destroy(async (sessionError) => {
    if (sessionError) {
      console.error(sessionError);
      return res.status(500).send('Ошибка при выходе из аккаунта');
    }

    try {
      if (userId) {
        await UserAction.create({ user_id: userId, action: 'logout', page: 'profile.html' });
      }
    } catch (error) {
      console.error(error);
    }

    res.redirect('/contracts.html');
  });
});
app.post('/api/feedback', async (req, res) => {
  try {
    const { name, phone, subject, message } = req.body;

    if (!name || !phone || !message) {
      return res.status(400).json({ error: 'Заполните все обязательные поля' });
    }

    const newFeedback = new Feedback({
      user_id: req.session.userId || null,
      subject: subject || 'Заявка с сайта',
      message: `Имя: ${name}
Телефон: ${phone}
Сообщение: ${message}`,
      status: 'new'
    });

    await newFeedback.save();
    res.status(201).json({ message: 'Заявка успешно отправлена! Мы свяжемся с вами.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка сервера' });
  }
});
app.get('/api/search', async (req, res) => {
  try {
    const query = String(req.query.q || '').trim();
    if (!query) return res.json([]);

    const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const services = await Service.find({
      $or: [
        { name: { $regex: safeQuery, $options: 'i' } },
        { short_description: { $regex: safeQuery, $options: 'i' } }
      ]
    });

    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Ошибка поиска' });
  }
});
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});