import React, { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup
} from "react-simple-maps";
import { Box, Typography, Paper, Stack } from "@mui/material";

const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/main/world.json";

// Группировка по твоему списку
const languageGroups = {
  // --- ТЮРКСКАЯ ГРУППА (Зеленый) ---
  KGZ: { group: "Тюркская", color: "#4caf50", lang: "Кыргызский" },
  KAZ: { group: "Тюркская", color: "#4caf50", lang: "Казахский" },
  TUR: { group: "Тюркская", color: "#4caf50", lang: "Турецкий" },
  UZB: { group: "Тюркская", color: "#4caf50", lang: "Узбекский" },
  AZE: { group: "Тюркская", color: "#4caf50", lang: "Азербайджанский" },
  TKM: { group: "Тюркская", color: "#4caf50", lang: "Туркменский" },

  // --- СЛАВЯНСКАЯ ГРУППА (Синий) ---
  RUS: { group: "Славянская", color: "#3f51b5", lang: "Русский" },
  BLR: { group: "Славянская", color: "#3f51b5", lang: "Белорусский" },
  UKR: { group: "Славянская", color: "#3f51b5", lang: "Украинский" },
  POL: { group: "Славянская", color: "#3f51b5", lang: "Польский" },

  // --- ГЕРМАНСКАЯ ГРУППА (Голубой/Индиго) ---
  DEU: { group: "Германская", color: "#7986cb", lang: "Немецкий" },
  GBR: { group: "Германская", color: "#7986cb", lang: "Английский" },
  USA: { group: "Германская", color: "#7986cb", lang: "Английский" },
  AUS: { group: "Германская", color: "#7986cb", lang: "Английский" },
  SWE: { group: "Германская", color: "#7986cb", lang: "Шведский" },

  // --- РОМАНСКАЯ ГРУППА (Фиолетовый) ---
  FRA: { group: "Романская", color: "#9c27b0", lang: "Французский" },
  ITA: { group: "Романская", color: "#9c27b0", lang: "Итальянский" },
  ESP: { group: "Романская", color: "#9c27b0", lang: "Испанский" },
  BRA: { group: "Романская", color: "#9c27b0", lang: "Португальский" },
  ROU: { group: "Романская", color: "#9c27b0", lang: "Румынский" },

  // --- СЕМИТСКАЯ ГРУППА (Песочный) ---
  SAU: { group: "Семитская", color: "#d7ccc8", lang: "Арабский" },
  EGY: { group: "Семитская", color: "#d7ccc8", lang: "Арабский" },
  IRQ: { group: "Семитская", color: "#d7ccc8", lang: "Арабский" },
  ISR: { group: "Семитская", color: "#d7ccc8", lang: "Иврит" },

  // --- КИТАЙСКАЯ ГРУППА (Красный) ---
  CHN: { group: "Китайская", color: "#e53935", lang: "Китайский" },
};

const LinguisticMap = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);

  return (
    <Box sx={{ p: 0, m: 0 }}>
      <Typography 
        variant="h4" 
        sx={{ textAlign: "center", fontWeight: 900, color: "#1a237e", mt: 1, mb: 1 }}
      >
       Народы и языки Мира
      </Typography>

      <Paper 
        elevation={0} 
        sx={{ 
          margin: "0 auto", 
          maxWidth: "98%", 
          borderRadius: "20px", 
          overflow: "hidden", 
          bgcolor: "#e3f2fd", 
          position: "relative",
          border: '1px solid #bbdefb'
        }}
      >
        <ComposableMap
          projectionConfig={{ scale: 145 }}
          style={{ width: "100%", height: "auto" }}
        >
          <ZoomableGroup center={[40, 15]}>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const countryCode = geo.id || geo.properties.ISO_A3;
                  const info = languageGroups[countryCode];

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => setSelectedCountry({ 
                        id: countryCode, 
                        ...info, 
                        name: geo.properties.NAME || geo.properties.name 
                      })}
                      style={{
                        default: {
                          fill: info ? info.color : "#eceff1",
                          outline: "none",
                          stroke: "#fff",
                          strokeWidth: 0.5
                        },
                        hover: { fill: "#ffeb3b", cursor: "pointer", outline: "none" },
                        pressed: { fill: "#fbc02d", outline: "none" }
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        {selectedCountry && (
          <Box 
            sx={{ 
              position: "absolute", 
              top: 20, 
              right: 20, 
              bgcolor: "rgba(255,255,255,0.95)", 
              p: 2, 
              borderRadius: "15px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              borderLeft: `6px solid ${selectedCountry.color || "#ccc"}`,
              minWidth: '180px'
            }}
          >
            <Typography variant="subtitle2" color="textSecondary">Страна</Typography>
            <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>{selectedCountry.name}</Typography>
            <Typography variant="subtitle2" color="textSecondary">Группа</Typography>
            <Typography variant="body1" sx={{ fontWeight: 700, color: selectedCountry.color }}>
              {selectedCountry.group || "Другая"}
            </Typography>
          </Box>
        )}
      </Paper>

      <Stack 
        direction="row" 
        spacing={1} 
        justifyContent="center" 
        sx={{ mt: 2, mb: 3, flexWrap: "wrap", gap: 1 }}
      >
        {[
          { label: "Тюркская", color: "#4caf50" },
          { label: "Славянская", color: "#3f51b5" },
          { label: "Германская", color: "#7986cb" },
          { label: "Романская", color: "#9c27b0" },
          { label: "Семитская", color: "#d7ccc8" },
          { label: "Китайская", color: "#e53935" }
        ].map((item) => (
          <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1, bgcolor: '#fff', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
            <Box sx={{ width: 14, height: 14, bgcolor: item.color, mr: 1, borderRadius: '3px' }} />
            <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.label}</Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default LinguisticMap;