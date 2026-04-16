import React from 'react';
import { Grid, Card, CardContent, Typography, Button, Box } from "@mui/material";

const EconomicMenu = ({ onTabChange }) => {
  const menuItems = [
    { id: 'atlas', title: 'Экономический атлас', icon: '📊', desc: 'Статистика ВВП и ресурсов' },
    // Здесь можно добавить другие пункты меню позже
  ];

  return (
    <Grid container spacing={3}>
      {menuItems.map((item) => (
        /* Убираем 'item', 'xs', 'sm'. 
           Используем объект 'size' — это магическое средство против варнингов.
        */
        <Grid key={item.id} size={{ xs: 12, sm: 6 }}>
          <Card sx={{ borderRadius: '20px', textAlign: 'center', p: 2 }}>
            <CardContent>
              <Typography variant="h3">{item.icon}</Typography>
              <Typography variant="h6" sx={{ my: 2, fontWeight: 'bold' }}>
                {item.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                {item.desc}
              </Typography>
              <Button 
                variant="contained" 
                fullWidth 
                onClick={() => onTabChange(item.id)}
                sx={{ borderRadius: '12px', bgcolor: '#2e7d32' }}
              >
                Открыть
              </Button>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default EconomicMenu;