import React, { useState } from 'react';
import { Grid, Card, CardContent, Typography, CardActions, Button, Box, Chip, Stack, Paper } from "@mui/material";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
// Импортируем компоненты
import PanoramaLecture from "./age9-12/PanoramaLecture";
import PanoramaExpedition from "./age9-12/PanoramaExpedition";
import ExpeditionMap from "./age9-12/ExpeditionMap"; 
// Предположим, ты создашь отдельный файл для теста, либо мы вставим его логику сюда
import ExpeditionQuiz from "./age9-12/ExpeditionQuiz"; 

const AgeGroup912 = ({ firebaseLessons, onNavigate }) => {
  // Расширяем состояния: "list", "lecture", "expedition", "expedition_menu", "history_map", "history_quiz"
  const [view, setView] = useState("list");

  const specialLessons = [
    { 
      id: "panorama", 
      title: "Гео-детектив", 
      content: "Угадай страну по панорамным снимкам улиц.", 
      icon: "🔍", 
      color: "#1a237e", 
      isSpecial: true,
      label: "Интерактив"
    },
    { 
      id: "history_map", 
      title: "Великие открытия 2.0", 
      content: "Стань капитаном! Изучай маршруты и сдай экзамен мореплавателя.", 
      icon: "⛵", 
      color: "#f57c00", 
      isSpecial: true,
      label: "Курс"
    }
  ];

  const allLessons = [...specialLessons, ...firebaseLessons.filter(l => l.ageGroup === "9-12")];

  // --- ЛОГИКА ПЕРЕКЛЮЧЕНИЯ ЭКРАНОВ ---

  // 1. Панорамы: Лекция
  if (view === "lecture") {
    return (
      <Box sx={{ p: 2 }}>
        <Button onClick={() => setView("list")} sx={{ mb: 2, fontWeight: 700 }}>⬅ Назад к списку</Button>
        <PanoramaLecture onStart={() => setView("expedition")} />
      </Box>
    );
  }

  // 2. Панорамы: Игра
  if (view === "expedition") {
    return (
      <Box sx={{ p: 2 }}>
        <Button onClick={() => setView("lecture")} sx={{ mb: 2, fontWeight: 700 }}>⬅ К теории</Button>
        <PanoramaExpedition />
      </Box>
    );
  }

  // 3. МЕНЮ КУРСА МОРЕПЛАВАТЕЛЕЙ (Тот самый "Штаб")
  if (view === "expedition_menu") {
    return (
      <Box sx={{ p: 4, textAlign: 'center', minHeight: '80vh' }}>
        <Button onClick={() => setView("list")} sx={{ mb: 4, fontWeight: 700 }}>⬅ Назад к урокам</Button>
        
        <Typography variant="h3" sx={{ fontWeight: 900, color: "#1a237e", mb: 2 }}>
          Курс мореплавателей ⚓
        </Typography>
        <Typography variant="h6" sx={{ color: "#546e7a", mb: 6 }}>
          Выбери свой следующий шаг, юнга!
        </Typography>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="center">
          <Paper 
            elevation={4}
            onClick={() => setView("history_map")}
            sx={{ 
              p: 4, width: 320, borderRadius: '40px', cursor: 'pointer', transition: '0.3s',
              border: '4px solid transparent',
              '&:hover': { transform: 'translateY(-10px)', borderColor: '#f57c00', boxShadow: 10 }
            }}
          >
            <Typography sx={{ fontSize: '5rem', mb: 2 }}>🗺️</Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>Живая карта</Typography>
            <Typography variant="body2" color="text.secondary">
              Изучай великие маршруты и запоминай детали для теста
            </Typography>
          </Paper>

          <Paper 
            elevation={4}
            onClick={() => setView("history_quiz")}
            sx={{ 
              p: 4, width: 320, borderRadius: '40px', cursor: 'pointer', transition: '0.3s',
              border: '4px solid transparent',
              '&:hover': { transform: 'translateY(-10px)', borderColor: '#1a237e', boxShadow: 10 }
            }}
          >
            <Typography sx={{ fontSize: '5rem', mb: 2 }}>🧩</Typography>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>Экзамен</Typography>
            <Typography variant="body2" color="text.secondary">
              Докажи, что ты настоящий мореплаватель и получи награду
            </Typography>
          </Paper>
        </Stack>
      </Box>
    );
  }

  // 4. Интерактивная карта
  if (view === "history_map") {
    return <ExpeditionMap onBack={() => setView("expedition_menu")} />;
  }

  // 5. Тест/Экзамен
  if (view === "history_quiz") {
    return (
      <Box sx={{ p: 2 }}>
         <Button onClick={() => setView("expedition_menu")} sx={{ mb: 2, fontWeight: 700 }}>⬅ Вернуться в штаб</Button>
         <ExpeditionQuiz onFinish={() => setView("expedition_menu")} />
      </Box>
    );
  }

  // --- ГЛАВНЫЙ СПИСОК УРОКОВ ---
  return (
    <Grid container spacing={4} sx={{ p: 2 }}>
      {allLessons.map(lesson => (
        <Grid item xs={12} sm={6} md={4} key={lesson.id} sx={{ display: 'flex' }}>
          <Card sx={{ 
            display: 'flex', flexDirection: 'column', width: '100%', borderRadius: '35px', 
            transition: '0.3s', '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 12px 30px rgba(0,0,0,0.12)' },
            position: 'relative', overflow: 'visible', bgcolor: 'white'
          }}>
            {lesson.label && (
              <Chip 
                label={lesson.label} 
                sx={{ position: 'absolute', top: -15, right: 20, bgcolor: lesson.color, color: 'white', fontWeight: 900, boxShadow: 3 }} 
              />
            )}

            <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 5 }}>
              <Box sx={{ fontSize: '4rem', mb: 2 }}>{lesson.icon}</Box>
              <Typography variant="h5" sx={{ fontWeight: 900, color: '#2c3e50', mb: 1 }}>{lesson.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ px: 2, lineHeight: 1.6 }}>{lesson.content}</Typography>
            </CardContent>

            <CardActions sx={{ p: 3, pt: 0 }}>
              <Button 
                fullWidth variant="contained" 
                sx={{ borderRadius: '20px', py: 1.5, fontWeight: 800, bgcolor: lesson.color || '#1976d2' }} 
                onClick={() => {
                  if (lesson.id === "panorama") setView("lecture");
                  else if (lesson.id === "history_map") setView("expedition_menu");
                  else onNavigate(lesson);
                }}
              >
                {lesson.isSpecial ? "ОТКРЫТЬ КУРС" : "ПЕРЕЙТИ"}
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default AgeGroup912;