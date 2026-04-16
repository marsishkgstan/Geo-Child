import React, { useState } from 'react';
import { Box, Typography, Button, Container, Fade, Paper, Stack } from "@mui/material";
// Проверь, что эти файлы лежат в той же папке
import WorldMapLesson from './WorldMapLesson';
import MapQuiz from './MapQuiz';

const AnimalsAdventure = () => {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', pb: 10 }}>
      <Container maxWidth="lg">
        <Typography variant="h3" textAlign="center" sx={{ fontWeight: 900, py: 5, fontFamily: 'Arial' }}>
          Мир Животных 🐘
        </Typography>

        {/* Стэк для вертикального расположения элементов */}
        <Stack spacing={4}>
          {/* 1. КАРТА (УРОК) */}
          <Paper elevation={3} sx={{ borderRadius: '40px', overflow: 'hidden' }}>
            <WorldMapLesson />
          </Paper>

          {/* 2. КНОПКА ПОЯВЛЕНИЯ ТЕСТА */}
          {!showQuiz && (
            <Box textAlign="center">
              <Button 
                variant="contained" 
                onClick={() => setShowQuiz(true)}
                sx={{ 
                  bgcolor: '#1a237e', borderRadius: '30px', px: 6, py: 2, fontSize: '1.2rem',
                  '&:hover': { bgcolor: '#0d1642' } 
                }}
              >
                Я ВСЁ ВЫУЧИЛ! ПЕРЕЙТИ К ТЕСТУ
              </Button>
            </Box>
          )}

          {/* 3. ТЕСТ (ПОЯВЛЯЕТСЯ СНИЗУ) */}
          {showQuiz && (
            <Fade in={showQuiz} timeout={800}>
              <Paper elevation={3} sx={{ p: 4, borderRadius: '40px', border: '2px solid #1a237e' }}>
                <Typography variant="h4" sx={{ mb: 4, fontWeight: 900, textAlign: 'center' }}>
                  Викторина 🎯
                </Typography>
                <MapQuiz />
              </Paper>
            </Fade>
          )}
        </Stack>
      </Container>
    </Box>
  );
};

export default AnimalsAdventure;