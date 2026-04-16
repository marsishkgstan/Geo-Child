import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Button, Stack } from "@mui/material";
import MenuBookIcon from '@mui/icons-material/MenuBook';
import QuizIcon from '@mui/icons-material/Quiz';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const FlagCourseMenu = ({ onSelectTheory, onSelectQuiz, onBack }) => {
  return (
    <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh', py: 6 }}>
      <Container maxWidth="md">
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={onBack}
          sx={{ mb: 4, fontWeight: 700, color: '#1a237e' }}
        >
          Назад в академию
        </Button>

        <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, textAlign: 'center', color: '#1a237e' }}>
          🚩 Курс: Код Флага
        </Typography>
        <Typography variant="h6" sx={{ mb: 6, textAlign: 'center', color: 'text.secondary', opacity: 0.8 }}>
          Выбери, с чего начнешь сегодня?
        </Typography>

        <Grid container spacing={4}>
          {/* Карточка ТЕОРИЯ */}
          <Grid item xs={12} sm={6}>
            <Card sx={{ 
              borderRadius: '30px', textAlign: 'center', p: 4, transition: '0.3s',
              '&:hover': { transform: 'translateY(-10px)', boxShadow: 10 }
            }}>
              <MenuBookIcon sx={{ fontSize: 80, color: '#3f51b5', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>База знаний</Typography>
              <Typography sx={{ mb: 4, color: 'text.secondary' }}>
                Изучи группы флагов, их символы и скрытые смыслы.
              </Typography>
              <Button 
                variant="contained" size="large" fullWidth
                onClick={onSelectTheory}
                sx={{ borderRadius: '15px', py: 1.5, bgcolor: '#3f51b5', fontWeight: 800 }}
              >
                Читать теорию
              </Button>
            </Card>
          </Grid>

          {/* Карточка КВИЗ */}
          <Grid item xs={12} sm={6}>
            <Card sx={{ 
              borderRadius: '30px', textAlign: 'center', p: 4, transition: '0.3s',
              '&:hover': { transform: 'translateY(-10px)', boxShadow: 10 }
            }}>
              <QuizIcon sx={{ fontSize: 80, color: '#fbc02d', mb: 2 }} />
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>Испытание</Typography>
              <Typography sx={{ mb: 4, color: 'text.secondary' }}>
                Проверь себя: сможешь ли ты узнать страну по её флагу?
              </Typography>
              <Button 
                variant="contained" size="large" fullWidth
                onClick={onSelectQuiz}
                sx={{ borderRadius: '15px', py: 1.5, bgcolor: '#fbc02d', color: 'black', fontWeight: 800 }}
              >
                Начать квиз
              </Button>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default FlagCourseMenu;