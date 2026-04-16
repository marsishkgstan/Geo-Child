import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "./services/firebase"; 
import { Routes, Route } from "react-router-dom";

// Базовые страницы
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import TeacherPage from "./pages/TeacherPage";
import StudentPage from "./pages/StudentPage";
import LessonPage from "./pages/LessonPage";
import QuizPage from "./pages/QuizPage";
import TestPage from "./pages/TestPage";

// Активности 6-9 лет
import AnimalsAdventure from "./activities/age6-9/AnimalsAdventure.jsx";
import WorldMapPuzzle from "./activities/age6-9/WorldMapPuzzle.jsx";
import TravelerBag from "./activities/age6-9/TravelerBag.jsx"; 

// Активности 12-15 лет
import EconomicAtlas from "./activities/age12-15/EconomicAtlas.jsx"; 

function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setRole(docSnap.data().role);
        }
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Загрузка GeoChild...</div>;

  return (
    <Routes>
      <Route path="/" element={<MainLayout user={user} role={role} />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        
        {/* Личные кабинеты */}
        <Route path="admin" element={<AdminPage />} />
        <Route path="teacher" element={<TeacherPage />} />
        <Route path="student" element={<StudentPage />} />
        
        {/* Система уроков */}
        <Route path="lesson/:id" element={<LessonPage />} />
        <Route path="quiz" element={<QuizPage />} />
        <Route path="test" element={<TestPage />} />
        
        {/* --- СЕКЦИЯ ИНТЕРАКТИВНЫХ ИГР (ACTIVITIES) --- */}
        
        {/* Группа 6-9 лет */}
        <Route path="activities/animals-adventure" element={<AnimalsAdventure />} />
        <Route path="activities/continents-puzzle" element={<WorldMapPuzzle />} />
        <Route path="activities/traveler-bag" element={<TravelerBag />} />

        {/* Группа 12-15 лет */}
        {/* ВАЖНО: Путь ниже должен совпадать с тем, что мы вызываем в StudentPage */}
        <Route path="activities/economic-atlas" element={<EconomicAtlas />} />
        
      </Route>
    </Routes>
  );
}

export default App;