/* eslint-disable no-undef */
const admin = require('firebase-admin');

// Прямо вставляем твой объект конфигурации сюда
const serviceAccount = {
  "type": "service_account",
  "project_id": "geochild-b00ae",
  "private_key_id": "85884d133994b98e9eaea73b8ba3da5259379f58",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQDhiLvFZz+IuvXn\nHsjIH6juXoKtnIEvpRdBTgQXg3sg1Sjx4N+okj1DqHQydJW5HBAdhL/kT44Q7YAO\n1fj3NxnOs5WVDlcNE7qLNJjnDV4as8qJueLZytzQd5wHXbDMULjB2Ma65FCVDtD1\nw1+yX7KEiSXbyLeH+kBht4mVcgg04IXHlgvU0K0sqNNIDmQZ7RS0Jin6lVAoLnct\nrDiupc1HO3djZ45+RGJsPwIbQViLUhQ9lBn1p7wBojyay7ayH+lY5Oq32utOB9nS\nQvzQWRq/6/MViNEJAbfIBHDHBJ38NtSxxhaBmpcHBLdcAsWdWesAypFGW6nbSEhA\XtBR39qBAgMBAAECggEASF7+EhxNkOydl+qS91TheowtVtSPx+AsFDKasYjpa+G6\n39MPMiKrMhjOIJq0qM/OhApjITo+FkSAAUK8P2gZCfEqoMgXOwUHqT/ZiNsLRXpI\nFeXmW4jzTpnzIZH497c3ckzDiJlXGl3Ew/hLrwtyV4FC+sHv0tyE6FZi+ee7pmuD\ni/bhRG/Co2LRMuNigbbHqsX1ka2w8uQC/qUTZnvWCfwprORG8af3rmJtjEhC5JtV\n+rObi2JxC6dbIvfzBDK/JM3ZNMOMVcP4Hba0kYF5+aQ2aNlU3jElE/+hH78xJ0G9\nQbP7Xb6LL4KybiZj0AANtOFCKXlQgodv514EE9memQKBgQDxM0YRML7GRurdE4CG\n4Xbu374t5mq+in9Opxcm1a7ZSdiU/iPdayCXEAg6OIR2pzXB+3sd44nACPXeW1Xp\nDkc/+EgLbYIhyS5d9zTOVIoEjyVXxRlW+3qSWmTt0ixUtTQE9u+BdHHx5Pqscwp1\n3Tz8tiA6EJRaCYlsPA7NlHCKHwKBgQDvX2Du8E9D+7V7bl6EqP+KbvwNzqSC2uc0\nX9KE1wB9jD9FIXw5uwtVpGYoxlo94noFyVI+bSXLTV5m735+u3cKnxjqdTYUnGN6\ntxxGSqdJeWwo+L5i21NxnikmsSieHksWx1yFmExZfR6j5B122HwzcqFLqTwHDO6G\nI1rZ/HJHXwKBgQDlVMMCBT7edv9IRAqoNCdI6COCsNo9YKG6vtQccH9WygfLYffn\nxrut5ehsst//kOxkDB/7QyTuGZbsXBtLA/Bquj6F3xEj3ozfevQSWf8AZroywYxe\nT60zCg98r6DGyaM0NTVz+Kt+OyC8ZoVDm58pCGGL08e58+ddqZzJiqGWMQKBgQDM\n4dg361wNFj6pnTgtV/ERbhkzQDGzBuZp/7JSnSwASbBF3XlUeHIlJYeDUvMekOBc\nX4qTgByfPGOWu1qL4qzrXG2ZECXv0kObX2tGBtPUoacgEnfyaUOstfEG+w+G9urS\nXmUku8xttBgrsy488OKtrmm8Nuf4KOtnyI8UkWzHBQKBgQCjvxX7vQwuLDe/3r9Z\nfpxqL2W6JJ5+oi9/YQ8HyJFaQgGT2OLN0LaVC8GsLbrRzZRA0bWanV2hFsmtmA/4\ngpQHARog5NSzFlK/M837vlHg0zcmt4vvQxotuF2cFDUh+v9ibp8Anc5Tyn6pdxfU\nW2lPQQV5HTRQb7oQaHmHxDcz0A==\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-fbsvc@geochild-b00ae.iam.gserviceaccount.com",
  "client_id": "103077036072251629326",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40geochild-b00ae.iam.gserviceaccount.com"
};

// Подключаем данные из твоего файла
const countriesData = require('./countries.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function importToFirestore() {
  console.log("⏳ Начинаю импорт стран в Firebase...");
  
  const countries = countriesData.countries;

  for (const country of countries) {
    try {
      // Записываем каждую страну в коллекцию 'countries'
      // Используем id страны (например 'USA', 'KGZ') как ID документа
      await db.collection('countries').doc(country.id).set(country);
      console.log(`✅ Успешно: ${country.name}`);
    } catch (error) {
      console.error(`❌ Ошибка загрузки для ${country.name}:`, error);
    }
  }

  console.log("🚀 Импорт завершен! Теперь твоя база наполнена данными.");
  process.exit();
}

importToFirestore();