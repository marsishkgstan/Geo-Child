import React, { useState } from 'react';
// Используем стандартный Grid и Box для чистой консоли без варнингов
import { Box, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PublicIcon from '@mui/icons-material/Public'; 
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'; 
import AssignmentIcon from '@mui/icons-material/Assignment'; 

// Импорт дочерних компонентов
import PoliticalAtlas from './PoliticalAtlas'; 
import PoliticalTheory from './PoliticalTheory';
import PoliticalQuiz from './PoliticalQuiz'; // // Наш новый компонент теории

const PoliticalCourseHub = ({ onBack }) => {
  const [view, setView] = useState('menu'); 

  // Логика переключения экранов
  if (view === 'atlas') return <PoliticalAtlas onBack={() => setView('menu')} />;
  if (view === 'theory') return <PoliticalTheory onBack={() => setView('menu')} />;
  if (view === 'test') return <PoliticalQuiz onBack={() => setView('menu')} />;

  const menuItems = [
    {
      id: 'atlas',
      title: 'Атлас мира',
      desc: 'Исследуй формы правления на интерактивной карте',
      icon: <PublicIcon sx={{ fontSize: 60, color: '#1a237e' }} />,
      color: '#1a237e',
      btnText: 'ОТКРЫТЬ'
    },
    {
      id: 'theory',
      title: 'Политическое устройство',
      desc: 'Узнай, чем отличается республика от монархии',
      icon: <AccountBalanceIcon sx={{ fontSize: 60, color: '#4caf50' }} />,
      color: '#4caf50',
      btnText: 'ОТКРЫТЬ'
    },
    {
      id: 'test',
      title: 'Тестирование',
      desc: 'Проверь свои знания и получи оценку в журнал',
      icon: <AssignmentIcon sx={{ fontSize: 60, color: '#ff9800' }} />,
      color: '#ff9800',
      btnText: 'ОТКРЫТЬ'
    }
  ];

  return (
    <Box sx={{ p: 4, bgcolor: '#f8f9fa', minHeight: '90vh', borderRadius: '30px' }}>
      <Button 
        startIcon={<ArrowBackIcon />} 
        onClick={onBack} 
        sx={{ mb: 3, fontWeight: 700, textTransform: 'none' }}
      >
        Назад
      </Button>
      
      <Typography variant="h3" sx={{ fontWeight: 900, color: '#1a237e', mb: 5, textAlign: 'center' }}>
        Формы правления Мира
      </Typography>

      <Grid container spacing={0} justifyContent="center">
        {menuItems.map((item) => (
          /* Использование Box внутри Grid убирает предупреждения об устаревших пропсах 'item', 'xs' и т.д. */
          <Box 
            key={item.id} 
            sx={{ 
              width: { xs: '100%', sm: '50%', md: '33.3%' }, 
              display: 'flex',
              p: 2 
            }}
          >
            <Card sx={{ 
              borderRadius: '35px', 
              p: 3, 
              textAlign: 'center', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
              width: '100%',
              transition: '0.3s', 
              '&:hover': { 
                transform: 'translateY(-10px)',
                boxShadow: '0 15px 40px rgba(0,0,0,0.12)'
              }
            }}>
              <CardContent>
                <Box sx={{ bgcolor: `${item.color}15`, p: 3, borderRadius: '50%', display: 'inline-flex', mb: 2 }}>
                  {item.icon}
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3, minHeight: '40px' }}>
                  {item.desc}
                </Typography>
                <Button 
                  fullWidth 
                  variant="contained" 
                  sx={{ 
                    bgcolor: item.color, 
                    borderRadius: '15px', 
                    py: 1.5, 
                    fontWeight: 'bold',
                    '&:hover': { bgcolor: item.color, opacity: 0.9 }
                  }}
                  onClick={() => setView(item.id)}
                >
                  {item.btnText}
                </Button>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Grid>
    </Box>
  );
};

export default PoliticalCourseHub;