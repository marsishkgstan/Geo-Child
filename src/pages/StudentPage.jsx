import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../services/firebase";
import { useNavigate } from "react-router-dom";
import { 
  Card, Typography, Button, Box, Container, CircularProgress, Stack,
  Grid // Используем стандартный Grid из основного пакета
} from "@mui/material";

// Импорты компонентов групп
import AgeGroup69 from "../activities/AgeGroup69";
import AgeGroup912 from "../activities/AgeGroup912";
import AgeGroup1215 from "../activities/AgeGroup1215";

// Импорты для 9-12
import PanoramaExpedition from "../activities/age9-12/PanoramaExpedition";

// Импорты для 12-15 (Лингвистика)
import LinguisticMap from "../activities/age12-15/LinguisticMap";
import OfficialLanguagesMap from "../activities/age12-15/OfficialLanguagesMap";
import LinguisticMenu from "./activities/LinguisticMenu";

// Импорты для 12-15 (Экономика)
import EconomicAtlas from "../activities/age12-15/EconomicAtlas";
import EconomicMenu from "./activities/EconomicMenu"; 

import QuizPage from "./QuizPage";

function StudentPage() {
  const navigate = useNavigate();
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ageGroup, setAgeGroup] = useState(null); 
  const [activeTab, setActiveTab] = useState("menu");

  useEffect(() => {
    const loadLessons = async () => {
      try {
        const snapshot = await getDocs(collection(db, "lessons"));
        setLessons(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (e) {
        console.error("Ошибка Firebase:", e);
      } finally {
        setLoading(false);
      }
    };
    loadLessons();
  }, []);

  const handleLessonNavigation = (lesson) => {
    if (lesson.id === "linguistic") {
      setAgeGroup("linguistic_game");
      setActiveTab("menu");
    } 
    else if (lesson.id === "panorama") {
      setAgeGroup("panorama_game");
    } 
    else if (lesson.id === "economic-atlas") {
      setAgeGroup("economic_game");
      setActiveTab("menu");
    }
    else if (lesson.path) {
      navigate(lesson.path);
    } 
    else {
      navigate(`/lesson/${lesson.id}`);
    }
  };

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <CircularProgress />
    </Box>
  );

  // --- ЭКРАН: ЭКОНОМИЧЕСКАЯ ГЕОГРАФИЯ ---
  if (ageGroup === "economic_game") return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f7f9' }}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', bgcolor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
        <Button 
          variant="outlined" 
          onClick={() => activeTab === "menu" ? setAgeGroup("12-15") : setActiveTab("menu")} 
          sx={{ borderRadius: '12px', mr: 2 }}
        >
          ⬅ Назад
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 900, color: '#2e7d32' }}>Экономическая география</Typography>
      </Box>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {activeTab === "menu" ? (
          <EconomicMenu onTabChange={setActiveTab} />
        ) : (
          <Box>
            {activeTab === "atlas" && <EconomicAtlas />}
          </Box>
        )}
      </Container>
    </Box>
  );

  // --- ЭКРАН: ЛИНГВИСТИКА ---
  if (ageGroup === "linguistic_game") return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f4f7f9' }}>
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', bgcolor: '#fff', borderBottom: '1px solid #e0e0e0' }}>
        <Button 
          variant="outlined" 
          onClick={() => activeTab === "menu" ? setAgeGroup("12-15") : setActiveTab("menu")} 
          sx={{ borderRadius: '12px', mr: 2 }}
        >
          ⬅ Назад
        </Button>
        <Typography variant="h5" sx={{ fontWeight: 900, color: '#1a237e' }}>Народы и языки Мира</Typography>
      </Box>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {activeTab === "menu" ? (
          <LinguisticMenu onTabChange={setActiveTab} />
        ) : (
          <Box>
            {activeTab === "atlas" && <LinguisticMap />}
            {activeTab === "official_languages" && <OfficialLanguagesMap />}
            {activeTab === "tests" && <QuizPage />}
          </Box>
        )}
      </Container>
    </Box>
  );

  // --- ЭКРАН: ПАНОРАМА ---
  if (ageGroup === "panorama_game") return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button variant="outlined" onClick={() => setAgeGroup("9-12")} sx={{ mb: 2, borderRadius: '12px' }}>⬅ Назад</Button>
      <PanoramaExpedition />
    </Container>
  );

  // --- ГЛАВНЫЙ ЭКРАН: ВЫБОР ВОЗРАСТА ---
  if (!ageGroup) return (
    <Box sx={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', py: 8 }}>
      <Container sx={{ textAlign: 'center' }}>
        <Typography variant="h2" sx={{ mb: 6, fontWeight: 900, color: '#1a237e' }}>ГеоДети 🌍</Typography>
        
        {/* Используем стандартный Grid как контейнер */}
        <Grid container spacing={4} justifyContent="center">
  {["6-9", "9-12", "12-15"].map(group => (
    <Grid key={group} size={{ xs: 12, sm: 4 }}>
      <Card 
        sx={{ 
          p: 4, 
          cursor: "pointer", 
          borderRadius: '35px', 
          transition: '0.3s', 
          '&:hover': { transform: 'translateY(-10px)', boxShadow: 6 } 
        }} 
        onClick={() => setAgeGroup(group)}
      >
        <Typography variant="h5" sx={{ fontWeight: 800 }}>Группа {group}</Typography>
      </Card>
    </Grid>
  ))}
</Grid>
      </Container>
    </Box>
  );

  // --- СПИСОК ЗАДАНИЙ ГРУППЫ ---
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f8f9fa', py: 6 }}>
      <Container maxWidth="lg">
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 6 }}>
          <Typography variant="h4" sx={{ fontWeight: 900 }}>Твои задания ({ageGroup} лет)</Typography>
          <Button variant="outlined" onClick={() => setAgeGroup(null)} sx={{ borderRadius: '15px' }}>Назад</Button>
        </Stack>
        
        {ageGroup === "6-9" && <AgeGroup69 firebaseLessons={lessons} onNavigate={handleLessonNavigation} />}
        {ageGroup === "9-12" && <AgeGroup912 firebaseLessons={lessons} onNavigate={handleLessonNavigation} />}
        {ageGroup === "12-15" && <AgeGroup1215 firebaseLessons={lessons} onNavigate={handleLessonNavigation} />}
      </Container>
    </Box>
  );
}

export default StudentPage;