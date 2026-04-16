import { db } from "../services/firebase";
import { collection, addDoc } from "firebase/firestore";
import { flagsData } from "../data/flagsData";

export const uploadFlagsToFirebase = async () => {
  try {
    console.log("Начинаю загрузку данных...");
    
    // Перебираем каждую группу из нашего файла flagsData.js
    for (const group of flagsData) {
      await addDoc(collection(db, "flagsCourses"), group);
      console.log(`Группа "${group.title}" успешно добавлена!`);
    }

    alert("Все данные о флагах успешно отправлены в Firebase! 🚀");
  } catch (error) {
    console.error("Ошибка при загрузке данных: ", error);
    alert("Произошла ошибка при загрузке.");
  }
};