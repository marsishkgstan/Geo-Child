import React from 'react';
import { Grid, Card, CardContent, Typography, Button, Box, Avatar } from "@mui/material";

const LinguisticMenu = ({ onTabChange }) => {
  const menuItems = [
    { 
      id: "atlas", 
      title: "Атлас мира", 
      desc: "Исследуй языковые семьи на интерактивной карте", 
      icon: "🌍", 
      color: "#1a237e",
      bgColor: "#e3f2fd"
    },
    { 
      id: "official_languages", 
      title: "Официальные языки", 
      desc: "Узнай, на каких языках говорят в разных странах", 
      icon: "🗣️", 
      color: "#4caf50",
      bgColor: "#e8f5e9"
    },
    { 
      id: "tests", 
      title: "Тестирование", 
      desc: "Проверь свои знания и получи оценку в журнал", 
      icon: "📝", 
      color: "#ff9800",
      bgColor: "#fff3e0"
    }
  ];

  return (
    <Grid container spacing={3} sx={{ mt: 2 }}>
      {menuItems.map((item) => (
        <Grid item xs={12} md={4} key={item.id} sx={{ display: 'flex' }}>
          <Card sx={{ 
            borderRadius: '30px', 
            width: '100%', 
            textAlign: 'center', 
            display: 'flex', 
            flexDirection: 'column',
            transition: '0.3s',
            '&:hover': { transform: 'translateY(-8px)', boxShadow: 6 }
          }}>
            <CardContent sx={{ flexGrow: 1, p: 4 }}>
              <Avatar sx={{ bgcolor: item.bgColor, width: 80, height: 80, mx: 'auto', mb: 3, fontSize: '2.5rem' }}>
                {item.icon}
              </Avatar>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: '#1a237e' }}>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {item.desc}
              </Typography>
            </CardContent>
            <Box sx={{ p: 3, pt: 0 }}>
              <Button 
                variant="contained" 
                fullWidth 
                onClick={() => onTabChange(item.id)}
                sx={{ borderRadius: '15px', py: 1.5, bgcolor: item.color }}
              >
                ОТКРЫТЬ
              </Button>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default LinguisticMenu;