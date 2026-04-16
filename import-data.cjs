const admin = require('firebase-admin');
const fs = require('fs');

// Исправленное имя файла с двойным расширением
const serviceAccount = require("./serviceAccountKey.json.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Читаем наш файл с достопримечательностями
const data = JSON.parse(fs.readFileSync('./locations.json', 'utf8'));

async function importData() {
  const collectionRef = db.collection('panoramas');
  console.log('🚀 Начинаю загрузку данных...');

  for (const item of data) {
    try {
      await collectionRef.add(item);
      console.log(`✅ Добавлено в базу: ${item.title}`);
    } catch (error) {
      console.error(`❌ Ошибка при добавлении ${item.title}:`, error);
    }
  }
  
  console.log('\n✨ Миссия выполнена! Проверь свою консоль Firebase.');
  process.exit();
}

importData();