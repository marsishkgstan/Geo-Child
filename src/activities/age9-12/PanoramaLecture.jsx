import React from 'react';
import { 
  Box, Typography, Card, CardContent, Grid, 
  Button, Paper, List, ListItem, ListItemIcon, ListItemText,
  Stack, Avatar, Zoom 
} from "@mui/material";
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import LandscapeIcon from '@mui/icons-material/Landscape';

const extraInfo = [
  { title: "Колизей", fact: "Вмещал 50 000 зрителей — это как целый футбольный стадион в древности!", iconUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiNsjT8wwZY5d-S4t3bYuv2P2dHQItRmi8wg&s" },
  { title: "Статуя Свободы", fact: "Её привезли из Франции в разобранном виде в 214 ящиках.", iconUrl: "https://png.pngtree.com/png-vector/20240408/ourlarge/pngtree-statue-of-liberty-isolated-on-white-png-image_12270973.png" },
  { title: "Мачу-Пикчу", fact: "Построен без цемента. Камни подогнаны так плотно, что не просунуть нож.", iconUrl: "https://vsevgory.com/wp-content/uploads/peru-960x1149.jpg" },
  { title: "Тадж-Махал", fact: "Его стены украшены самоцветами, которые светятся в лучах луны.", iconUrl: "https://png.pngtree.com/thumb_back/fh260/background/20250423/pngtree-iconic-taj-mahal-at-sunrise-image_17208786.jpg" },
  { title: "Китайская стена", fact: "Её длина — более 21 000 км. Это как два раза проехать через всю Россию!", iconUrl: "https://img.freepik.com/premium-photo/great-wall-china-landmark_53876-456079.jpg?semt=ais_hybrid&w=740&q=80" },
  { title: "Пирамиды Гизы", fact: "Единственное из древних чудес света, сохранившееся до наших дней.", iconUrl: "https://pohcdn.com/sites/default/files/styles/node__blog_post__bp_banner/public/hero_banner/giza-pyramids.jpg" },
  { title: "Сиднейская опера", fact: "Крыша состоит из более чем 1 миллиона шведских кафельных плиток.", iconUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSU4ItwgeSJr458YRrFLh4dhOGC1UROgADjiQ&s" },
  { title: "Петра", fact: "Название переводится как «Скала». Город вырезан прямо внутри каньона.", iconUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLi6HOCypZ1LgkJ-sIYO7ZDFHbr6kVgIBu_g&s" },
  { title: "Христос-Искупитель", fact: "Размах рук статуи — 28 метров. Это как ширина девятиэтажного дома.", iconUrl: "https://www.fotoprizer.ru/img/3128_orig.jpg" },
  { title: "Биг-Бен", fact: "Это название не башни, а огромного 13-тонного колокола внутри неё.", iconUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRY6hzmR9Dy7_UIlfvrLgkiTEscAAPDT-PAGw&s" },
  { title: "Бурдж-Халифа", fact: "Закат на верхних этажах виден на несколько минут дольше, чем внизу.", iconUrl: "https://tripventura.com/cdn/shop/files/Dubai_Burj_Khalifa_at_the_Top_124th_and_125th_Floor_Tickets_-_Tripventura.jpg?v=1757058594" },
  { title: "Чичен-Ица", fact: "Эхо у пирамиды Кукулькана отвечает криком священной птицы Кетцаль.", iconUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDUmim_gblAlasqVjkniW_Z8e7iSmKyhabDQ&s" }
];

const PanoramaLecture = ({ onStart }) => {
  return (
    <Box sx={{ py: 2, animation: 'fadeIn 0.8s' }}>
      {/* 1. Header */}
      <Paper elevation={0} sx={{ p: 4, borderRadius: '30px', bgcolor: '#1a237e', color: 'white', mb: 4 }}>
        <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>🗺️ Твой Гид по Миру</Typography>
        <Typography variant="h6" sx={{ opacity: 0.9 }}>
          Изучи подсказки по 12 величайшим местам планеты перед началом экспедиции!
        </Typography>
      </Paper>

      {/* 2. Main Blocks */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: '25px', height: '100%', borderLeft: '8px solid #ffd600' }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <LocationCityIcon color="warning" />
                <Typography variant="h5" sx={{ fontWeight: 800 }}>Эхо древности</Typography>
              </Stack>
              <List dense>
                <ListItem><ListItemIcon sx={{ minWidth: 40 }}>🏛️</ListItemIcon><ListItemText primary="Колизей (Италия)" secondary="Громадный амфитеатр в Риме." /></ListItem>
                <ListItem><ListItemIcon sx={{ minWidth: 40 }}>🏜️</ListItemIcon><ListItemText primary="Пирамиды (Египет)" secondary="Древние гробницы в песках." /></ListItem>
                <ListItem><ListItemIcon sx={{ minWidth: 40 }}>🧱</ListItemIcon><ListItemText primary="Петра (Иордания)" secondary="Город в розовых скалах." /></ListItem>
                <ListItem><ListItemIcon sx={{ minWidth: 40 }}>🏔️</ListItemIcon><ListItemText primary="Мачу-Пикчу (Перу)" secondary="Забытый город инков в горах." /></ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: '25px', height: '100%', borderLeft: '8px solid #00e5ff' }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <TravelExploreIcon color="info" />
                <Typography variant="h5" sx={{ fontWeight: 800 }}>Символы стран</Typography>
              </Stack>
              <List dense>
                <ListItem><ListItemIcon sx={{ minWidth: 40 }}>🗽</ListItemIcon><ListItemText primary="Статуя Свободы (США)" secondary="Символ Нью-Йорка." /></ListItem>
                <ListItem><ListItemIcon>⛪</ListItemIcon><ListItemText primary="Христос-Искупитель (Бразилия)" secondary="Статуя над Рио." /></ListItem>
                <ListItem><ListItemIcon sx={{ minWidth: 40 }}>🕌</ListItemIcon><ListItemText primary="Тадж-Махал (Индия)" secondary="Белоснежный мавзолей." /></ListItem>
                <ListItem><ListItemIcon sx={{ minWidth: 40 }}>🌉</ListItemIcon><ListItemText primary="Биг-Бен (Великобритания)" secondary="Часы на берегу Темзы." /></ListItem>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 3. Info Cards Section */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" sx={{ fontWeight: 800, mb: 3, textAlign: 'center', color: '#1a237e' }}>
          ✨ Интересные факты для знатоков
        </Typography>
        <Grid container spacing={2}>
          {extraInfo.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Zoom in style={{ transitionDelay: `${index * 50}ms` }}>
                <Paper 
                  elevation={1} 
                  sx={{ 
                    p: 2, 
                    borderRadius: '20px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 2,
                    minHeight: '100px', // Делаем все карточки одной высоты
                    border: '1px solid #e0e0e0',
                    transition: '0.3s',
                    '&:hover': { boxShadow: 4, transform: 'scale(1.02)' }
                  }}
                >
                  <Avatar 
                    src={item.iconUrl} 
                    alt={item.title}
                    variant="rounded"
                    sx={{ width: 60, height: 60, borderRadius: '15px', flexShrink: 0 }} 
                  />
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#d32f2f', fontSize: '0.9rem' }}>
                      {item.title}
                    </Typography>
                    <Typography variant="caption" sx={{ lineHeight: 1.2, display: 'block', color: '#555' }}>
                      {item.fact}
                    </Typography>
                  </Box>
                </Paper>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* 4. Start Button */}
      <Box sx={{ mt: 8, pb: 4, textAlign: 'center' }}>
        <Button 
          variant="contained" 
          onClick={onStart}
          sx={{ 
            borderRadius: '25px', px: 12, py: 2.5, fontSize: '1.5rem', fontWeight: 900,
            bgcolor: '#d32f2f',
            boxShadow: '0 10px 30px rgba(211, 47, 47, 0.4)',
            '&:hover': { bgcolor: '#b71c1c', transform: 'translateY(-3px)' },
            transition: '0.3s'
          }}
        >
          ПОЕХАЛИ! ✈️
        </Button>
      </Box>
    </Box>
  );
};

export default PanoramaLecture;