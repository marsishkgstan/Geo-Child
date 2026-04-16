
import { db } from "../services/firebase";
import { collection, addDoc } from "firebase/firestore";
import { quizData } from "./quizData"; // Твой массив с 15 вопросами

export const uploadQuestionsToFirebase = async () => {
  try {
    const colRef = collection(db, "linguo_questions");
    
    // Проходим циклом по каждому вопросу из твоего файла
    for (const question of quizData) {
      await addDoc(colRef, {
        q: question.q,
        options: question.options,
        correct: question.correct,
        order: question.order || 0,
        imageUrl: question.imageUrl || null
      });
    }
    
    console.log("🚀 Все 15 вопросов успешно улетели в Firestore!");
    alert("Данные загружены!");
  } catch (error) {
    console.error("❌ Ошибка при загрузке:", error);
    alert("Произошла ошибка, чекни консоль.");
  }
};