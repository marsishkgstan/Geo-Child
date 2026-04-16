import React, { useState, useEffect } from "react";
import { db } from "../../services/firebase"; 
import { collection, getDocs } from "firebase/firestore";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { 
  Box, Typography, Button, Drawer, Divider, Chip, Stack, 
  Fade, CircularProgress, TextField, InputAdornment, Alert,
  Paper, CardMedia // Добавлен CardMedia для фото
} from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import InfoIcon from '@mui/icons-material/Info';

const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/main/world.json";

const themeColors = {
  MONARCHY: "#546e7a",
  ABSOLUTE_MONARCHY: "#8d6e73",
  REPUBLIC: "#42a5f5",
  UNIQUE: "#66bb6a",
  THEOCRACY: "#ab47bc",
  MIXED: "#ffa726",
  BG_MAP: "#f0f2f5",
  EMPTY_COUNTRY: "#ffffff",
  STROKE: "#d1d9e0"
};

const PoliticalAtlas = ({ onBack }) => {
  const [politicalData, setPoliticalData] = useState({});
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "political_atlas"));
        const data = {};
        querySnapshot.forEach((doc) => {
          data[doc.id.toUpperCase()] = doc.data();
        });
        setPoliticalData(data);
      } catch (e) {
        console.error("Ошибка Firebase:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const checkVisibility = (country) => {
    if (!country) return false;
    const matchesSearch = 
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (country.category && country.category.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFilter = 
      activeFilter === "ALL" || 
      (activeFilter === "MONARCHY" && country.form.includes("Монархия")) ||
      (activeFilter === "REPUBLIC" && country.form.includes("Республика")) ||
      (activeFilter === "FEDERATION" && country.structure.includes("Федерация"));

    return matchesSearch && matchesFilter;
  };

  if (loading) return <Box sx={{ display: 'flex', py: 10, justifyContent: 'center' }}><CircularProgress /></Box>;

  return (
    <Fade in={true} timeout={800}>
      <Box sx={{ p: { xs: 1, md: 3 }, bgcolor: themeColors.BG_MAP, borderRadius: '30px', minHeight: '90vh' }}>
        
        <Paper elevation={0} sx={{ p: 2, mb: 3, borderRadius: '20px', border: '1px solid #e0e0e0' }}>
          <Stack direction={{ xs: 'column', lg: 'row' }} spacing={2} alignItems="center">
            <Button 
              startIcon={<ArrowBackIcon />} 
              onClick={onBack} 
              sx={{ borderRadius: '12px', textTransform: 'none', fontWeight: 700 }}
            >
              Назад
            </Button>
            
            <TextField 
              fullWidth
              placeholder="Поиск страны или региона..."
              size="small"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: '12px', bgcolor: '#f8f9fa' } }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchIcon color="disabled" /></InputAdornment>,
              }}
            />

            <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', width: { xs: '100%', lg: 'auto' }, pb: { xs: 1, lg: 0 } }}>
              {["ALL", "MONARCHY", "REPUBLIC", "FEDERATION"].map((f) => (
                <Chip 
                  key={f}
                  label={f === "ALL" ? "Все" : f === "MONARCHY" ? "👑 Монархии" : f === "REPUBLIC" ? "🏛 Республики" : "🌐 Федерации"}
                  onClick={() => setActiveFilter(f)}
                  variant={activeFilter === f ? "filled" : "outlined"}
                  color={activeFilter === f ? "primary" : "default"}
                  sx={{ fontWeight: 600, px: 1 }}
                />
              ))}
            </Stack>
          </Stack>
        </Paper>

        <Box sx={{ position: 'relative', bgcolor: '#fff', borderRadius: '25px', boxShadow: '0 10px 40px rgba(0,0,0,0.04)', overflow: 'hidden' }}>
          <ComposableMap projectionConfig={{ scale: 145, center: [20, 0] }} style={{ width: "100%", height: "auto" }}>
            <Geographies geography={geoUrl}>
              {({ geographies }) => geographies.map((geo) => {
                const isoCode = (geo.properties.ISO_A3 || geo.id || "").toUpperCase();
                const country = politicalData[isoCode];
                const isVisible = checkVisibility(country);
                
                const fillContent = country 
                  ? (isVisible ? (themeColors[country.colorKey] || themeColors.REPUBLIC) : themeColors.EMPTY_COUNTRY)
                  : themeColors.EMPTY_COUNTRY;

                return (
                  <Geography 
                    key={geo.rsmKey} 
                    geography={geo}
                    onClick={() => {
                      if (country && isVisible) setSelectedCountry(country);
                    }}
                    style={{
                      default: { 
                        fill: fillContent, 
                        opacity: country ? (isVisible ? 1 : 0.15) : 0.4, 
                        stroke: themeColors.STROKE, 
                        strokeWidth: 0.5, 
                        outline: "none",
                        transition: 'all 0.5s ease'
                      },
                      hover: { 
                        fill: country && isVisible ? "#ffca28" : fillContent, 
                        cursor: country && isVisible ? 'pointer' : 'default', 
                        outline: "none",
                        strokeWidth: 1
                      },
                    }}
                  />
                );
              })}
            </Geographies>
          </ComposableMap>
        </Box>

        <Drawer 
          anchor="right" 
          open={Boolean(selectedCountry)} 
          onClose={() => setSelectedCountry(null)} 
          PaperProps={{ sx: { width: { xs: '100%', sm: 450 }, borderRadius: '30px 0 0 30px' } }}
        >
          {selectedCountry && (
            <Box sx={{ p: 4 }}>
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#1a237e', mb: 1 }}>
                {selectedCountry.name}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                🏢 Столица: {selectedCountry.capital}
              </Typography>
              
              <Stack direction="row" spacing={1} sx={{ mb: 4 }}>
                <Chip 
                  label={selectedCountry.form} 
                  sx={{ bgcolor: themeColors[selectedCountry.colorKey], color: '#fff', fontWeight: 700 }} 
                />
                <Chip label={selectedCountry.structure} variant="outlined" sx={{ fontWeight: 600 }} />
              </Stack>

              {/* Реальное фото из imageUrl */}
              <Box sx={{ width: '100%', height: 240, borderRadius: '20px', overflow: 'hidden', mb: 4, boxShadow: '0 8px 20px rgba(0,0,0,0.1)' }}>
                <CardMedia
                  component="img"
                  height="240"
                  image={selectedCountry.imageUrl || "https://via.placeholder.com/400x240?text=Загрузка..."}
                  alt={selectedCountry.capital}
                  sx={{ objectFit: 'cover' }}
                />
              </Box>

              <Typography variant="subtitle1" sx={{ fontWeight: 800, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                <InfoIcon color="primary" fontSize="small" /> ПОДРОБНЕЕ:
              </Typography>
              
              <Alert severity="success" icon={false} sx={{ borderRadius: '15px', bgcolor: '#f1f8e9', border: '1px solid #dcedc8', '& .MuiAlert-message': { color: '#33691e', fontSize: '1.1rem', fontStyle: 'italic' } }}>
                "{selectedCountry.interestingFact}"
              </Alert>

              <Box sx={{ mt: 4, p: 2, bgcolor: '#f8f9fa', borderRadius: '15px' }}>
                <Typography variant="body2" color="text.secondary">
                  <b>Тип:</b> {selectedCountry.subType}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  <b>Регион:</b> {selectedCountry.category}
                </Typography>
              </Box>
            </Box>
          )}
        </Drawer>
      </Box>
    </Fade>
  );
};

export default PoliticalAtlas;