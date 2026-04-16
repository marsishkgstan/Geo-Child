import React from 'react';
import { Box, Typography, Container, Stack } from "@mui/material";
import { useNavigate } from 'react-router-dom';

const AgeGroup69 = () => {
  const navigate = useNavigate();

  const cardStyle = {
    width: '200px',        // Сделали еще уже для 3-х в ряд
    height: '280px',       // Компактная высота
    cursor: 'pointer',
    bgcolor: 'white',
    borderRadius: '35px',
    p: 2.5,
    textAlign: 'center',
    border: '2px solid #1a237e',
    boxShadow: '0 8px 20px rgba(0,0,0,0.03)',
    transition: '0.3s',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 12px 30px rgba(0,0,0,0.08)' }
  };

  return (
    <Box sx={{ py: 4 }}>
      <Container maxWidth="lg">
        <Stack 
          direction="row" 
          spacing={2} // Уменьшили расстояние между ними
          justifyContent="center" 
          alignItems="center"
        >
          {/* КАРТОЧКА 1: ЖИВОТНЫЕ */}
          <Box onClick={() => navigate('/activities/animals-adventure')} sx={cardStyle}>
            <Box>
              <Box sx={{ fontSize: '45px', mt: 1 }}>🐘</Box>
              <Typography variant="h6" sx={{ fontWeight: 900, fontSize: '1.1rem' }}>Животные</Typography>
              <Typography variant="caption" color="textSecondary">Карта и тест</Typography>
            </Box>
            <Box sx={{ bgcolor: '#1a237e', color: 'white', py: 1, borderRadius: '15px', fontWeight: 900, fontSize: '0.8rem' }}>ПЕРЕЙТИ</Box>
          </Box>

          {/* КАРТОЧКА 2: ПАЗЛ */}
          <Box onClick={() => navigate('/activities/continents-puzzle')} sx={cardStyle}>
            <Box>
              <Box sx={{ fontSize: '45px', mt: 1 }}>🧩</Box>
              <Typography variant="h6" sx={{ fontWeight: 900, fontSize: '1.1rem' }}>Пазл</Typography>
              <Typography variant="caption" color="textSecondary">Собери мир</Typography>
            </Box>
            <Box sx={{ bgcolor: '#1a237e', color: 'white', py: 1, borderRadius: '15px', fontWeight: 900, fontSize: '0.8rem' }}>ИГРАТЬ</Box>
          </Box>

          {/* КАРТОЧКА 3: ЧЕМОДАН (Новая!) */}
          <Box onClick={() => navigate('/activities/traveler-bag')} sx={{...cardStyle, border: '2px solid #fbc02d'}}>
            <Box>
              <Box sx={{ fontSize: '45px', mt: 1 }}>🧳</Box>
              <Typography variant="h6" sx={{ fontWeight: 900, fontSize: '1.1rem' }}>Чемодан</Typography>
              <Typography variant="caption" color="textSecondary">6 миссий</Typography>
            </Box>
            <Box sx={{ bgcolor: '#fbc02d', color: '#1a237e', py: 1, borderRadius: '15px', fontWeight: 900, fontSize: '0.8rem' }}>В ПУТЬ!</Box>
          </Box>

        </Stack>
      </Container>
    </Box>
  );
};

export default AgeGroup69;