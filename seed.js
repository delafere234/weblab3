const mongoose = require('mongoose');
const Service = require('./models/Service');

async function seedServices() {
  try {
    await mongoose.connect('mongodb://localhost:27017/vet_clinic_db');
    console.log('База подключена. Добавляем услуги...');

    await Service.deleteMany({});

    const services = [
      { name: 'Осмотр и консультация', category: 'Терапия', short_description: 'Первичный прием, сбор анамнеза', price: 1500 },
      { name: 'Вакцинация', category: 'Терапия', short_description: 'Комплексные прививки', price: 2000 },
      { name: 'УЗИ диагностика', category: 'Терапия', short_description: 'Исследование внутренних органов', price: 2500 },
      { name: 'Стерилизация', category: 'Хирургия', short_description: 'Плановая операция', price: 5000 },
      { name: 'Стрижка', category: 'Груминг', short_description: 'Гигиеническая и модельная стрижка', price: 2500 },
      { name: 'Чистка ушей', category: 'Груминг', short_description: 'Профилактический уход', price: 500 }
    ];

    await Service.insertMany(services);
    console.log('Услуги успешно добавлены!');
  } catch (error) {
    console.error('Ошибка заполнения услуг:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedServices();
