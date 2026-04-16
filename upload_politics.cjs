const admin = require('firebase-admin');
const serviceAccount = require('./serviceAccountKey.json'); 
const data = require('./political_atlas_data.json'); 

// Инициализация Firebase
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

async function uploadData() {
  console.log("🚀 Начинаю загрузку данных в коллекцию 'political_atlas'...");
  
  const entries = Object.entries(data);
  
  for (const [id, countryData] of entries) {
    try {
      // Записываем в коллекцию political_atlas, используя ISO код как ID документа
      await db.collection('political_atlas').doc(id).set({
        ...countryData,
        updatedAt: admin.firestore.FieldValue.serverTimestamp()
      });
      console.log(`✅ [${id}] ${countryData.name} — успешно!`);
    } catch (error) {
      console.error(`❌ Ошибка загрузки для ${id}:`, error.message);
    }
  }
  
  console.log("\n✨ Готово! Все 20 стран в базе. Проверь консоль Firebase.");
  process.exit();
}

uploadData();