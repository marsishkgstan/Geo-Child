import React from "react"
import { 
  Box, Typography, Button, Container, Grid, Paper, 
  Stack, Divider, Card, CardContent 
} from "@mui/material"
import { useNavigate } from "react-router-dom"
import PublicIcon from '@mui/icons-material/Public'; 
import ExploreIcon from '@mui/icons-material/Explore'; 
import LocationOnIcon from '@mui/icons-material/LocationOn';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';

function HomePage() {
  const navigate = useNavigate();

  return (
    <Box sx={{ bgcolor: '#f4f7f9', minHeight: '100vh' }}>
      {/* --- ГЛАВНЫЙ ЭКРАН (HERO) --- */}
      <Box sx={{ 
        background: "linear-gradient(145deg, #0d47a1 0%, #1976d2 100%)",
        color: "white",
        pt: { xs: 8, md: 12 },
        pb: { xs: 15, md: 20 },
        position: 'relative',
        clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 100%)', // Геометрический скос снизу
        overflow: 'hidden'
      }}>
        {/* Фоновые декорации: Линии координат */}
        <Box sx={{ 
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          opacity: 0.1,
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />

        <Container maxWidth="lg">
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <Stack spacing={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ExploreIcon sx={{ color: '#ffca28' }} />
                  <Typography variant="overline" sx={{ letterSpacing: 2, fontWeight: 'bold' }}>
                    ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА
                  </Typography>
                </Box>
                
                <Typography variant="h1" sx={{ 
                  fontWeight: 900, 
                  fontSize: { xs: '3rem', md: '5rem' },
                  textShadow: '2px 4px 10px rgba(0,0,0,0.3)'
                }}>
                  Geo-Child
                </Typography>

                <Typography variant="h5" sx={{ maxWidth: '600px', fontWeight: 300, lineHeight: 1.6 }}>
                  Путеводитель в мир большой географии. Изучай страны, 
                  проходи квизы и открывай новые горизонты знаний прямо сейчас.
                </Typography>

                <Box sx={{ pt: 2 }}>
                  <Button 
                    variant="contained" 
                    size="large"
                    onClick={() => navigate("/login")}
                    sx={{ 
                      bgcolor: '#ffca28', 
                      color: '#0d47a1',
                      px: 6, py: 2,
                      borderRadius: '50px',
                      fontSize: '1.2rem',
                      fontWeight: '800',
                      boxShadow: '0 10px 20px rgba(255,202,40,0.4)',
                      '&:hover': { bgcolor: '#ffe082', transform: 'scale(1.05)' },
                      transition: '0.3s'
                    }}
                  >
                    ВОЙТИ В СИСТЕМУ
                  </Button>
                </Box>
              </Stack>
            </Grid>
          </Grid>
        </Container>

        {/* Большой анимированный глобус сбоку */}
        <PublicIcon sx={{ 
          position: 'absolute', 
          right: '-100px', 
          top: '10%', 
          fontSize: '500px', 
          color: 'rgba(255,255,255,0.05)',
          animation: 'rotate 100s linear infinite'
        }} />
      </Box>

      {/* --- ИНФОРМАЦИОННЫЕ КАРТОЧКИ --- */}
      <Container maxWidth="lg" sx={{ mt: -10, position: 'relative', zIndex: 10 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', textAlign: 'center', p: 2 }}>
              <CardContent>
                <LocationOnIcon sx={{ fontSize: 50, color: '#f44336', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Локации</Typography>
                <Typography variant="body2" color="text.secondary">
                  Более 200 стран с детальной информацией: столицы, валюты и история.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', textAlign: 'center', p: 2 }}>
              <CardContent>
                <TravelExploreIcon sx={{ fontSize: 50, color: '#4caf50', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 800 }}>Экспедиции</Typography>
                <Typography variant="body2" color="text.secondary">
                  Панорамные туры по объектам ЮНЕСКО и чудесам природы.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)', textAlign: 'center', p: 2 }}>
              <CardContent>
                <PublicIcon sx={{ fontSize: 50, color: '#2196f3', mb: 2 }} />
                <Typography variant="h6" sx={{ fontWeight: 800 }}>3 Возрастных Группы</Typography>
                <Typography variant="body2" color="text.secondary">
                  Контент адаптирован для детей от 6 до 15 лет по сложности.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* --- ФУТЕР ИЛИ ДОП ТЕКСТ --- */}
      <Box sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ color: '#0d47a1', fontWeight: 900, mb: 2 }}>
          Стань экспертом в Географии
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          Платформа разработана для школ и внеклассного обучения.
        </Typography>
        <Divider sx={{ width: '100px', mx: 'auto', borderBottomWidth: 3, bgcolor: '#ffca28' }} />
      </Box>

      {/* CSS Анимация вращения глобуса */}
      <style>
        {`
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </Box>
  )
}

export default HomePage