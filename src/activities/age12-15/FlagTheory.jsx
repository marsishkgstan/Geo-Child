import React, { useState } from 'react';
import { 
  Box, Container, Typography, Grid, Card, CardContent, 
  Collapse, IconButton, Stack, Divider, Chip, 
  Button, Zoom, Paper 
} from "@mui/material";
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { flagsData } from "../../data/flagsData"; 

const FlagTheory = ({ onBack }) => {
  const [expandedId, setExpandedId] = useState(null);

  const handleExpandClick = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <Box sx={{ bgcolor: '#f0f2f5', minHeight: '100vh', pb: 10 }}>
      <Box sx={{ bgcolor: '#1a237e', color: 'white', pt: 6, pb: 8, mb: -4 }}>
        <Container maxWidth="lg">
          <Button 
            startIcon={<ArrowBackIcon />} 
            onClick={onBack} 
            sx={{ color: 'white', mb: 3, fontWeight: 700 }}
          >
            Вернуться в Хаб
          </Button>
          <Typography variant="h2" sx={{ fontWeight: 900, mb: 2 }}>
            🕵️‍♂️ Код Флага
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9 }}>
            Разгадай тайные смыслы флагов мира.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {flagsData.map((group, index) => (
            <Grid key={group.id} size={{ xs: 12 }}>
              <Zoom in={true} style={{ transitionDelay: `${index * 100}ms` }}>
                <Card sx={{ borderRadius: '30px', overflow: 'hidden', boxShadow: '0 10px 40px rgba(0,0,0,0.08)' }}>
                  <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
                    <Box sx={{ p: 4, bgcolor: '#fafafa', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '280px' }}>
                      <Stack direction="row" spacing={-2}>
                        {group.flags.slice(0, 3).map((f, i) => (
                          <Box key={i} component="img" src={f.img} sx={{ width: 100, height: 60, borderRadius: '8px', boxShadow: 3, border: '2px solid white', transform: `rotate(${i % 2 === 0 ? -5 : 5}deg)` }} />
                        ))}
                      </Stack>
                    </Box>
                    <CardContent sx={{ flex: 1, p: 4 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                        <Box>
                          <Chip label={group.commonFeature} color="primary" size="small" sx={{ mb: 2, fontWeight: 800 }} />
                          <Typography variant="h4" sx={{ fontWeight: 900, color: '#1a237e' }}>{group.title}</Typography>
                          <Typography variant="body1" color="text.secondary">{group.description}</Typography>
                        </Box>
                        <IconButton onClick={() => handleExpandClick(group.id)}>
                          <ExpandMoreIcon sx={{ transform: expandedId === group.id ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.3s' }} />
                        </IconButton>
                      </Stack>
                      <Collapse in={expandedId === group.id} timeout="auto" unmountOnExit>
                        <Divider sx={{ my: 3 }} />
                        <Typography variant="h6" sx={{ fontWeight: 800, mb: 2, display: 'flex', alignItems: 'center' }}>
                          <TipsAndUpdatesIcon sx={{ mr: 1, color: '#ff9800' }} /> Как это работает?
                        </Typography>
                        <Typography variant="body1" sx={{ mb: 4, bgcolor: '#fffde7', p: 2, borderRadius: '15px' }}>{group.theoryBlock}</Typography>
                        <Grid container spacing={2}>
                          {group.flags.map((flag, i) => (
                            <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
                              <Paper elevation={0} sx={{ p: 2, bgcolor: '#f8f9fa', borderRadius: '20px', textAlign: 'center' }}>
                                <Box component="img" src={flag.img} sx={{ width: '100%', borderRadius: '10px', mb: 1 }} />
                                <Typography sx={{ fontWeight: 800 }}>{flag.country}</Typography>
                                <Typography variant="caption" color="text.secondary">{flag.meaning}</Typography>
                              </Paper>
                            </Grid>
                          ))}
                        </Grid>
                      </Collapse>
                    </CardContent>
                  </Box>
                </Card>
              </Zoom>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default FlagTheory;