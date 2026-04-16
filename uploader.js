// uploader.js
import { db } from "../../services/firebase"; 
import { doc, setDoc } from "firebase/firestore";

const quizData = [ /* ваш массив из 20 вопросов */ ];

export const uploadQuiz = async () => {
  try {
    for (const item of quizData) {
      // ВАЖНО: записываем в "quizzes", как в вашем коде
      await setDoc(doc(db, "quizzes", `question_${item.id}`), item);
    }
    alert("Готово! Все 20 вопросов в Firebase.");
  } catch (error) {
    console.error("Ошибка:", error);
  }
};