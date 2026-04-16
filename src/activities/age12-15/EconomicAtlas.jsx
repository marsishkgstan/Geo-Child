import React, { useState, useEffect } from "react";
import { db } from "../../services/firebase"; 
import { collection, getDocs } from "firebase/firestore";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import EconomicQuiz from "./EconomicQuiz";

import { 
  Box, Typography, Button, Drawer, Divider, Chip, Stack, 
  Paper, Fade, CircularProgress, Zoom
} from "@mui/material";
import QuizIcon from '@mui/icons-material/Quiz';
import MapIcon from '@mui/icons-material/Map';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import QueryStatsIcon from '@mui/icons-material/QueryStats';

const geoUrl = "https://raw.githubusercontent.com/lotusms/world-map-data/main/world.json";
const EURO_MONEY_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8TxpzESUNRjejoT-50Yiz5KkUMS9vOA5xQg&s";

const blockInfo = {
  G7: { name: "Большая семёрка (G7)", color: "#1976d2", desc: "США, Канада, Великобритания, Франция, Германия, Италия, Япония." },
  BRICS: { name: "БРИКС (BRICS)", color: "#d32f2f", desc: "Бразилия, Россия, Индия, Китай, ЮАР и партнеры." },
  EU: { name: "Европейский союз (ЕС)", color: "#ed6c02", desc: "Экономический союз 27 европейских государств." },
  EUROZONE: { name: "Еврозона", color: "#9c27b0", desc: "Страны ЕС, использующие евро (€)." },
  SCO: { name: "ШОС (SCO)", color: "#2e7d32", desc: "Шанхайская организация сотрудничества." },
  EAEU: { name: "ЕАЭС (EAEU)", color: "#0288d1", desc: "Евразийский экономический союз." }
};

const CountryFlag = ({ isoCode }) => {
  if (!isoCode) return null;
  const exceptions = { PAK: "pk", USA: "us", DEU: "de", GBR: "gb", CAN: "ca", JPN: "jp", BRA: "br", RUS: "ru", IND: "in", CHN: "cn", ZAF: "za" };
  const flagCode = exceptions[isoCode.toUpperCase()] || isoCode.substring(0, 2).toLowerCase();
  return (
    <Box sx={{ boxShadow: 3, borderRadius: '12px', overflow: 'hidden', width: 120, height: 80, mb: 3, border: '2px solid #fff' }}>
      <img src={`https://flagcdn.com/w160/${flagCode}.png`} alt={isoCode} style={{ width: '100%', height: 'auto', display: 'block' }} />
    </Box>
  );
};

const MoneyImage = ({ url, currencyName }) => {
  if (!url) return null;
  return (
    <Box sx={{ mt: 1, mb: 4, p: 2, borderRadius: '20px', bgcolor: '#fff', boxShadow: "0 6px 20px rgba(0,0,0,0.1)", border: '1px solid #eee' }}>
      <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 800, mb: 1, display: 'block', textAlign: 'center' }}>
        Валюта: {currencyName}
      </Typography>
      <Box sx={{ overflow: 'hidden', borderRadius: '12px' }}>
        <img src={url} alt="Banknote" style={{ width: '100%', height: 'auto', display: 'block' }} />
      </Box>
    </Box>
  );
};

const EconomicAtlas = () => {
  const [countriesData, setCountriesData] = useState({});
  const [selectedBlock, setSelectedBlock] = useState("ALL");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("menu"); 

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "countries"));
        const data = {};
        querySnapshot.forEach((doc) => { data[doc.id.toUpperCase()] = doc.data(); });
        
        const euroZoneCodes = ["AUT","BEL","HRV","CYP","EST","FIN","FRA","DEU","GRC","IRL","ITA","LVA","LTU","LUX","MLT","NLD","PRT","SVK","SVN","ESP"];
        euroZoneCodes.forEach(code => {
          if (!data[code]) {
            data[code] = { blocks: ["EU", "EUROZONE"], currency: "Евро (€)", name: "Страна Еврозоны", gdp: "Уточняется", info: "Входит в состав Еврозоны.", moneyURL: EURO_MONEY_URL };
          } else {
            if (!data[code].blocks) data[code].blocks = [];
            if (!data[code].blocks.includes("EUROZONE")) data[code].blocks.push("EUROZONE");
            if (!data[code].moneyURL) data[code].moneyURL = EURO_MONEY_URL;
          }
        });
        setCountriesData(data);
      } catch (e) { console.error(e); } finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const getCountryColor = (geo) => {
    const isoCode = (geo.properties.ISO_A3 || geo.id || "").toUpperCase();
    const country = countriesData[isoCode];
    
    if (!country) return "#f5f5f5";

    if (selectedBlock === "ALL") {
      // Ищем первый союз из списка страны, который есть в нашем справочнике blockInfo
      const firstKnownBlock = country.blocks?.find(b => blockInfo[b.toUpperCase()]);
      return firstKnownBlock ? blockInfo[firstKnownBlock.toUpperCase()].color : "#cfd8dc";
    }

    const isMatch = country.blocks?.some(b => b.toUpperCase() === selectedBlock);
    return isMatch ? blockInfo[selectedBlock].color : "#eeeeee";
  };

  if (loading) return <Box sx={{ display: 'flex', py: 10, justifyContent: 'center' }}><CircularProgress /></Box>;

  if (viewMode === "menu") {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '70vh' }}>
        <Zoom in={true}>
          <Paper elevation={6} sx={{ p: 5, borderRadius: '40px', textAlign: 'center', maxWidth: 450, width: '100%', border: '1px solid #e0e0e0' }}>
            <Box sx={{ mb: 3, display: 'inline-flex', p: 2, bgcolor: '#f1f8e9', borderRadius: '20px' }}>
              <QueryStatsIcon sx={{ fontSize: 60, color: '#2e7d32' }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: '#1a237e' }}>Экономический атлас</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 5 }}>Статистика ВВП и союзов.</Typography>
            <Stack spacing={2}>
              <Button variant="contained" fullWidth size="large" startIcon={<MapIcon />} onClick={() => setViewMode("map")} sx={{ bgcolor: '#2e7d32', borderRadius: '15px', py: 2, fontWeight: 'bold' }}>ОТКРЫТЬ КАРТУ</Button>
              <Button variant="outlined" fullWidth size="large" startIcon={<QuizIcon />} onClick={() => setViewMode("quiz")} sx={{ borderRadius: '15px', py: 2, fontWeight: 'bold' }}>ПРОЙТИ ТЕСТ</Button>
            </Stack>
          </Paper>
        </Zoom>
      </Box>
    );
  }

  if (viewMode === "quiz") return <EconomicQuiz onBack={() => setViewMode("menu")} />;

  return (
    <Fade in={true}>
      <Box sx={{ p: 3, bgcolor: '#f4f7f9', borderRadius: '30px', minHeight: '80vh' }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Button startIcon={<ArrowBackIcon />} onClick={() => setViewMode("menu")} sx={{ fontWeight: 'bold', color: '#1a237e' }}>Назад</Button>
          <Typography variant="h5" sx={{ fontWeight: 900, color: '#1a237e' }}>Интерактивная карта</Typography>
          <Button variant="contained" color="secondary" startIcon={<QuizIcon />} onClick={() => setViewMode("quiz")} sx={{ borderRadius: '15px' }}>Тест</Button>
        </Stack>

        <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" sx={{ mb: 3 }}>
          <Button variant={selectedBlock === "ALL" ? "contained" : "outlined"} onClick={() => setSelectedBlock("ALL")} sx={{ borderRadius: '25px', mb: 1 }}>Все союзы</Button>
          {Object.keys(blockInfo).map((key) => (
            <Button 
              key={key} 
              variant={selectedBlock === key ? "contained" : "outlined"} 
              onClick={() => setSelectedBlock(key)}
              sx={{ 
                mb: 1, borderRadius: '25px', 
                borderColor: blockInfo[key].color, 
                color: selectedBlock === key ? 'white' : blockInfo[key].color, 
                bgcolor: selectedBlock === key ? blockInfo[key].color : 'transparent' 
              }}
            >
              {key}
            </Button>
          ))}
        </Stack>

        {/* ПАНЕЛЬ ОПИСАНИЯ СОЮЗА (Вернули!) */}
        <Fade in={selectedBlock !== "ALL"}>
          <Paper sx={{ 
            p: 2, mb: 3, borderRadius: '15px', 
            borderLeft: `8px solid ${blockInfo[selectedBlock]?.color || '#ccc'}`,
            display: selectedBlock === "ALL" ? 'none' : 'block'
          }}>
            <Typography variant="h6" sx={{ fontWeight: 800, color: blockInfo[selectedBlock]?.color }}>{blockInfo[selectedBlock]?.name}</Typography>
            <Typography variant="body2" color="text.secondary">{blockInfo[selectedBlock]?.desc}</Typography>
          </Paper>
        </Fade>

        <Box sx={{ bgcolor: 'white', borderRadius: '25px', overflow: 'hidden', boxShadow: 3, border: '1px solid #e0e0e0' }}>
          <ComposableMap projectionConfig={{ scale: 145 }}>
            <Geographies geography={geoUrl}>
              {({ geographies }) => geographies.map((geo) => {
                const isoCode = (geo.properties.ISO_A3 || geo.id || "").toUpperCase();
                return (
                  <Geography 
                    key={geo.rsmKey} geography={geo}
                    onClick={() => {
                      const data = countriesData[isoCode];
                      if (data) setSelectedCountry({ ...data, displayID: geo.properties.name, isoCode: isoCode });
                    }}
                    style={{
                      default: { fill: getCountryColor(geo), outline: "none", stroke: "#fff", strokeWidth: 0.5 },
                      hover: { fill: "#ffeb3b", cursor: 'pointer', outline: "none" },
                    }}
                  />
                );
              })}
            </Geographies>
          </ComposableMap>
        </Box>

        <Drawer anchor="right" open={Boolean(selectedCountry)} onClose={() => setSelectedCountry(null)}>
          <Box sx={{ width: 400, p: 4 }}>
            {selectedCountry && (
              <>
                <CountryFlag isoCode={selectedCountry.isoCode} />
                <Typography variant="h4" sx={{ fontWeight: 900, mb: 1, color: '#1a237e' }}>{selectedCountry.fullName || selectedCountry.name || selectedCountry.displayID}</Typography>
                <Chip label={selectedCountry.currency} color="success" sx={{ mb: 3, fontWeight: 700 }} />
                <Divider sx={{ mb: 3 }} />
                <Stack spacing={3}>
                  <MoneyImage url={selectedCountry.moneyURL} currencyName={selectedCountry.currency} />
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 800 }}>Союзы</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mt: 1 }}>
                      {selectedCountry.blocks?.map(block => (
                        <Chip key={block} label={block} size="small" sx={{ bgcolor: blockInfo[block.toUpperCase()]?.color || '#757575', color: 'white', fontWeight: 700, mb: 0.5 }} />
                      ))}
                    </Stack>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 800 }}>ВВП</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800 }}>{selectedCountry.gdp} {selectedCountry.gdpUnit || "млрд $"}</Typography>
                  </Box>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: '15px', bgcolor: '#f9f9f9' }}>
                    <Typography variant="body2" sx={{ lineHeight: 1.6 }}>{selectedCountry.info}</Typography>
                  </Paper>
                </Stack>
              </>
            )}
          </Box>
        </Drawer>
      </Box>
    </Fade>
  );
};

export default EconomicAtlas;