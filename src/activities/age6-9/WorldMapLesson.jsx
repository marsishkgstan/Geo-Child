import { useState } from "react";
import { 
  Box, Typography, Paper, Fade, Modal, 
  IconButton, Divider, Stack 
} from "@mui/material";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker
} from "react-simple-maps";

// Иконки для красоты
import CloseIcon from "@mui/icons-material/Close";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import PublicIcon from "@mui/icons-material/Public";
import TipsAndUpdatesIcon from "@mui/icons-material/TipsAndUpdates";

import { animals } from "./animalsData";
import styles from "./WorldMapLesson.module.css";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

function WorldMapLesson() {
  const [selectedAnimal, setSelectedAnimal] = useState(null);

  const handleClose = () => setSelectedAnimal(null);

  return (
    <Box className={styles.container}>
      {/* Фоновые декорации */}
      <div className={`${styles.decor} ${styles.pawsTopLeft}`}>🐾</div>
      <div className={`${styles.decor} ${styles.pawsBottomRight}`}>🐾</div>

      <Typography variant="h3" className={styles.title} sx={{ fontSize: { xs: '2rem', md: '3rem' }, textAlign: 'center', mb: 1 }}>
        🐾 Мир Животных
      </Typography>
      
      <Typography variant="h6" className={styles.subtitle} sx={{ textAlign: 'center', mb: 4 }}>
        Нажми на героя, чтобы узнать его историю!
      </Typography>

      {/* Контейнер карты */}
      <Box className={styles.mapWrapper} sx={{ position: 'relative' }}>
        <ComposableMap
          projectionConfig={{ scale: 190, center: [10, 0] }}
          style={{ width: "100%", height: "auto" }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  style={{
                    default: { fill: "#FFFDF2", outline: "none", stroke: "#E0D7C8", strokeWidth: 0.5 },
                    hover: { fill: "#FFF9C4", outline: "none", cursor: "pointer" },
                  }}
                />
              ))
            }
          </Geographies>

          {animals.map((animal) => (
            <Marker
              key={`marker-${animal.animal}`}
              coordinates={animal.coordinates}
              onClick={() => setSelectedAnimal(animal)}
            >
              <image
                href={animal.image}
                width={45}
                height={45}
                x={-22.5}
                y={-22.5}
                style={{
                  cursor: "pointer",
                  transition: "transform 0.3s ease"
                }}
                className={styles.mapAnimalIcon}
              />
            </Marker>
          ))}
        </ComposableMap>
      </Box>

      {/* БОЛЬШАЯ КАРТОЧКА (MODAL) */}
      <Modal
        open={Boolean(selectedAnimal)}
        onClose={handleClose}
        closeAfterTransition
        sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}
      >
        <Fade in={Boolean(selectedAnimal)}>
          <Paper sx={{ 
            position: 'relative', 
            width: '100%', 
            maxWidth: 550, 
            borderRadius: '30px', 
            p: 4, 
            bgcolor: '#fffef2',
            border: `6px solid ${selectedAnimal?.color || '#8d6e63'}`,
            boxShadow: '0 20px 50px rgba(0,0,0,0.2)',
            outline: 'none'
          }}>
            {/* Кнопка закрыть */}
            <IconButton 
              onClick={handleClose}
              sx={{ position: 'absolute', top: 15, right: 15, bgcolor: '#efebe9' }}
            >
              <CloseIcon />
            </IconButton>

            {/* Шапка карточки */}
            <Stack direction="row" spacing={3} alignItems="center" sx={{ mb: 3 }}>
              <Box 
                component="img" 
                src={selectedAnimal?.image} 
                sx={{ width: 100, height: 100, objectFit: 'contain' }} 
              />
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900, color: '#5d4037' }}>
                  {selectedAnimal?.animal}
                </Typography>
                <Typography variant="h6" sx={{ color: selectedAnimal?.color, fontWeight: 'bold' }}>
                  {selectedAnimal?.country}
                </Typography>
              </Box>
            </Stack>

            <Divider sx={{ mb: 3, borderBottomWidth: 2 }} />

            {/* Контент */}
            <Stack spacing={2.5}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <PublicIcon sx={{ color: '#2196f3' }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#5d4037' }}>О стране и природе:</Typography>
                  <Typography variant="body1" sx={{ color: '#6d4c41' }}>{selectedAnimal?.countryInfo}</Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <MenuBookIcon sx={{ color: '#4caf50' }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#5d4037' }}>Повадки и манеры:</Typography>
                  <Typography variant="body1" sx={{ color: '#6d4c41' }}>{selectedAnimal?.manners}</Typography>
                </Box>
              </Box>

              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                bgcolor: '#fff3e0', 
                p: 2, 
                borderRadius: '20px', 
                border: '1px dashed #ff9800' 
              }}>
                <TipsAndUpdatesIcon sx={{ color: '#ff9800' }} />
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', color: '#e65100' }}>А ты знал?</Typography>
                  <Typography variant="body2" sx={{ color: '#bf360c', fontStyle: 'italic' }}>{selectedAnimal?.fact}</Typography>
                </Box>
              </Box>
            </Stack>
          </Paper>
        </Fade>
      </Modal>

      <Typography variant="body1" className={styles.footerHint} sx={{ textAlign: 'center', mt: 3 }}>
        ✨ Исследуй планету вместе с нами!
      </Typography>
    </Box>
  );
}

export default WorldMapLesson;