import React, { useState } from 'react';
import { 
  Grid, Card, CardContent, Typography, CardActions, 
  Button, Box, Chip, Fade, CardMedia 
} from "@mui/material";
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import PublicIcon from '@mui/icons-material/Public';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FlagIcon from '@mui/icons-material/Flag';

// Импорты компонентов курса
import PoliticalCourseHub from './age12-15/PoliticalCourseHub';
import FlagTheory from './age12-15/FlagTheory'; 
import FlagCourseMenu from './age12-15/FlagCourseMenu'; 
import FlagQuiz from './age12-15/FlagQuiz';

const AgeGroup1215 = ({ firebaseLessons, onNavigate, user }) => {
  // Состояния для навигации
  const [showPolitics, setShowPolitics] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('hub'); 

  // Статические спецкурсы
  const specialLessons = [
    { 
      id: "flag-detective", 
      title: "Код Флага", 
      image: "https://images.unsplash.com/photo-1526948531399-320e7e40f0ca?auto=format&fit=crop&w=800", 
      content: "Разгадай тайные смыслы и найди связи между флагами мира.", 
      icon: <FlagIcon sx={{ fontSize: 40, color: '#fbc02d' }} />, 
      color: "#fbc02d", 
      isSpecial: true,
      tag: "Вексиллология",
      btnText: "ОТКРЫТЬ"
    },
    { 
      id: "linguistic", 
      title: "Геолингвистика", 
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800", 
      content: "Обзор языков, наречий и языковых семей мира.", 
      icon: <PublicIcon sx={{ fontSize: 40, color: '#e53935' }} />, 
      color: "#e53935", 
      isSpecial: true,
      tag: "Аналитика"
    },
    { 
      id: "economic-atlas", 
      title: "Экономика", 
      image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800",
      content: "Атлас ВВП, мировых валют и торговых союзов.", 
      icon: <QueryStatsIcon sx={{ fontSize: 40, color: '#2e7d32' }} />, 
      color: "#2e7d32", 
      isSpecial: true,
      tag: "Интерактив"
    },
    { 
      id: "political-world", 
      title: "Формы правления", 
      image: "https://images.unsplash.com/photo-1512495039889-52a3b799c9bc?auto=format&fit=crop&w=800", 
      content: "Исследуй, как устроена власть: от республик до монархий.", 
      icon: <AccountBalanceIcon sx={{ fontSize: 40, color: '#5e35b1' }} />, 
      color: "#5e35b1", 
      isSpecial: true,
      tag: "Политология"
    }
  ];

  const allLessons = [
    ...specialLessons, 
    ...firebaseLessons.filter(l => l.ageGroup === "12-15")
  ];

  // --- ЛОГИКА ОТОБРАЖЕНИЯ ЭКРАНОВ ---

  if (showPolitics) {
    return <PoliticalCourseHub onBack={() => setShowPolitics(false)} />;
  }

  // Экран меню курса (выбор между теорией и квизом)
  if (currentScreen === 'flag-menu') {
    return (
      <FlagCourseMenu 
        onSelectTheory={() => setCurrentScreen('flag-theory')}
        onSelectQuiz={() => setCurrentScreen('flag-quiz')}
        onBack={() => setCurrentScreen('hub')}
      />
    );
  }

  // Экран теории флагов
  if (currentScreen === 'flag-theory') {
    return <FlagTheory onBack={() => setCurrentScreen('flag-menu')} />;
  }

  // Экран квиза (передаем user для отправки результатов)
  if (currentScreen === 'flag-quiz') {
    return <FlagQuiz user={user} onBack={() => setCurrentScreen('flag-menu')} />;
  }

  // ГЛАВНЫЙ ХАБ (СПИСОК КАРТОЧЕК)
  return (
    <Fade in={true} timeout={600}>
      <Box sx={{ flexGrow: 1, py: 4, px: 2 }}>
        <Typography 
          variant="h4" 
          sx={{ fontWeight: 900, color: '#1a237e', mb: 6, textAlign: 'center' }}
        >
          Академия исследователей (12–15 лет)
        </Typography>

        <Grid container spacing={3}>
          {allLessons.map((lesson) => (
            <Grid key={lesson.id} item xs={12} sm={6} md={4} lg={3} sx={{ display: 'flex' }}>
              <Card 
                sx={{ 
                  display: 'flex', flexDirection: 'column', width: '100%', 
                  borderRadius: '28px', position: 'relative', overflow: 'hidden', 
                  transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': { transform: 'translateY(-8px)', boxShadow: 8 },
                  border: lesson.isSpecial ? `2px solid ${lesson.color}30` : '1px solid #e0e6ed',
                }}
              >
                {lesson.tag && (
                  <Chip 
                    label={lesson.tag} 
                    sx={{ 
                      position: 'absolute', top: 15, right: 15, zIndex: 2,
                      bgcolor: 'rgba(255,255,255,0.9)', fontWeight: 800, color: lesson.color 
                    }} 
                  />
                )}

                <CardMedia
                  component="img"
                  height="170"
                  image={lesson.image || lesson.imageUrl || "https://via.placeholder.com/400x200?text=No+Image"}
                  alt={lesson.title}
                  sx={{ objectFit: 'cover', bgcolor: '#f5f5f5' }}
                />

                <CardContent sx={{ flexGrow: 1, textAlign: 'center', pt: 3, px: 2 }}>
                  <Box sx={{ mb: 1, display: 'flex', justifyContent: 'center' }}>
                    {lesson.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: '#1a237e' }}>
                    {lesson.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ minHeight: '40px' }}>
                    {lesson.content}
                  </Typography>
                </CardContent>
                
                <CardActions sx={{ p: 2.5, pt: 0 }}>
                  <Button 
                    fullWidth 
                    variant={lesson.isSpecial ? "contained" : "outlined"}
                    sx={{ 
                      borderRadius: '14px', py: 1.3, fontWeight: 800,
                      bgcolor: lesson.isSpecial ? lesson.color : 'transparent',
                      color: lesson.isSpecial ? 'white' : (lesson.color || '#1a237e'),
                      borderColor: lesson.color || '#1a237e',
                    }} 
                    onClick={() => {
                      if (lesson.id === 'political-world') setShowPolitics(true);
                      else if (lesson.id === 'flag-detective') setCurrentScreen('flag-menu');
                      else onNavigate(lesson);
                    }}
                  >
                    {lesson.btnText || "ИЗУЧИТЬ"}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Fade>
  );
};

export default AgeGroup1215;