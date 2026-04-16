import React, { useState } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";
import { Box, Typography, Paper, Divider } from "@mui/material";

const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/main/world.json";

const languageData = {
  ru: { 
    name: "Русский", 
    color: "#2196f3", 
    total: "258 млн", 
    countries: ["RUS", "BLR", "KAZ", "KGZ", "TJK", "UZB", "TKM", "MDA"] 
  },
  en: { 
    name: "English", 
    color: "#3f51b5", 
    total: "1.5 млрд", 
    // IND удалена отсюда, чтобы не было конфликта цветов
    countries: ["USA", "GBR", "CAN", "AUS", "NZL", "IRL", "ZAF", "NGA", "PHL", "PAK", "KEN", "GHA", "JAM", "SGP"] 
  },
  hi: { 
    name: "हिन्दी (Хинди)", 
    color: "#ff5722", // Яркий оранжевый специально для Индии
    total: "600 млн", 
    countries: ["IND"] 
  },
  zh: { 
    name: "Китайский", 
    color: "#f44336", 
    total: "1.1 млрд", 
    countries: ["CHN", "TWN", "SGP", "MYS"] 
  },
  es: { 
    name: "Español", 
    color: "#ff9800", 
    total: "548 млн", 
    countries: ["ESP", "MEX", "COL", "ARG", "PER", "VEN", "CHL", "ECU", "GTM", "CUB", "BOL", "DOM", "HND", "PRY", "SLV", "NIC", "CRI", "PAN", "URY", "PUR"] 
  },
  fr: { 
    name: "Français", 
    color: "#e91e63", // Розовый
    total: "300 млн", 
    // Франция + огромная часть Африки
    countries: ["FRA", "CAN", "BEL", "CHE", "COD", "MDG", "CMR", "CIV", "NER", "SEN", "MLI", "TCD", "GIN", "GAB", "COG"] 
  },
  pt: { 
    name: "Português", 
    color: "#9c27b0", // Фиолетовый
    total: "250 млн", 
    countries: ["BRA", "PRT", "AGO", "MOZ", "CPV", "GNB", "STP"] 
  },de: { 
    name: "Deutsch", 
    color: "#607d8b", // Стальной синий
    total: "135 млн", 
    countries: ["DEU", "AUT", "CHE", "LUX", "LIE"] 
  },
  ar: { 
    name: "العربية", 
    color: "#4caf50", 
    total: "422 млн", 
    countries: ["SAU", "EGY", "DZA", "SDN", "IRQ", "MAR", "YEM", "SYR", "TUN", "JOR", "LBY", "ARE", "MRT", "OMN", "KWT", "QAT", "LBN", "PSE"] 
  }
};

const OfficialLanguagesMap = () => {
  const [hoveredInfo, setHoveredInfo] = useState(null);

  // Функция для поиска языка по коду страны
  const getLanguageForCountry = (countryId) => {
    return Object.entries(languageData).find(([, lang]) => 
      lang.countries.includes(countryId)
    );
  };

  return (
    <Box sx={{ p: 1, bgcolor: '#fff', borderRadius: '35px' }}>
      <Typography variant="h4" sx={{ fontWeight: 900, mb: 2, textAlign: 'center', color: '#1a237e' }}>
        Глобальный Атлас Языков 🌍
      </Typography>

      {/* Большая Карта */}
      <Box sx={{ 
        bgcolor: '#f0f4f8', 
        borderRadius: '30px', 
        overflow: 'hidden', 
        border: '1px solid #d1d9e6',
        height: '650px', // Увеличили высоту
        position: 'relative'
      }}>
        <ComposableMap projectionConfig={{ scale: 160, center: [15, 0] }} style={{ width: "100%", height: "100%" }}>
          <ZoomableGroup zoom={1}>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const countryLang = getLanguageForCountry(geo.id);
                  const isColored = !!countryLang;
                  
                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onMouseEnter={() => {
                        if (isColored) {
                          setHoveredInfo({
                            name: countryLang[1].name,
                            country: geo.id,
                            color: countryLang[1].color
                          });
                        }
                      }}
                      onMouseLeave={() => setHoveredInfo(null)}
                      style={{
                        default: {
                          // Теперь все страны красятся сразу
                          fill: isColored ? countryLang[1].color : "#e0e0e0",
                          outline: "none",
                          stroke: "#fff",
                          strokeWidth: 0.5,
                          transition: "0.3s"
                        },
                        hover: {
                          fill: isColored ? "#ffd600" : "#d1d1d1",
                          outline: "none",
                          cursor: isColored ? "pointer" : "default"
                        }
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        {/* Плавающая подсказка (Tooltip) */}
        {hoveredInfo && (
          <Paper sx={{ 
            position: 'absolute', bottom: 20, right: 20, p: 2, 
            borderRadius: '20px', borderLeft: `6px solid ${hoveredInfo.color}`,
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
          }}>
            <Typography variant="h6" sx={{ fontWeight: 800 }}>{hoveredInfo.name}</Typography>
            <Typography variant="body2">Регион: {hoveredInfo.country}</Typography>
          </Paper>
        )}
      </Box>

      {/* Легенда (список цветов внизу) */}
      <Box sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 3, mt: 3 }}>
        {Object.values(languageData).map((lang) => (
          <Box key={lang.name} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 16, height: 16, borderRadius: '4px', bgcolor: lang.color }} />
            <Typography variant="caption" sx={{ fontWeight: 700 }}>{lang.name} ({lang.total})</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default OfficialLanguagesMap;