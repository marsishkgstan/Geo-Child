import React, { useState, useEffect } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Line,
  ZoomableGroup,
  Marker
} from "react-simple-maps";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  Button,
  Typography,
  Paper,
  Stack,
  Card,
  CardContent,
  Divider,
  IconButton,
  Modal
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ExploreIcon from '@mui/icons-material/Explore';
import QuizIcon from '@mui/icons-material/Quiz'; // Иконка для теста
import { voyagesData } from "../../data/voyagesData";
import { quizData } from "../../data/quizData"; // Не забудь создать этот файл

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";
const lerp = (start, end, t) => start + (end - start) * t;

const ExpeditionMap = ({ onBack }) => {
  const [selectedVoyage, setSelectedVoyage] = useState(null);
  const [shipPos, setShipPos] = useState([0, 0]);
  const [expanded, setExpanded] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  // Сброс при выборе новой экспедиции
  const handleSelect = (v) => {
    setSelectedVoyage(null);
    setExpanded(false);
    setTimeout(() => {
      setSelectedVoyage(v);
      setShipPos(v.path[0]);
    }, 100);
  };

  useEffect(() => {
    if (!selectedVoyage) return;
    let start = null;
    const duration = 5000;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const totalPoints = selectedVoyage.path.length - 1;
      const exactIndex = progress * totalPoints;
      const idx = Math.floor(exactIndex);
      const nextIdx = Math.min(idx + 1, totalPoints);
      const t = exactIndex - idx;

      const p1 = selectedVoyage.path[idx];
      const p2 = selectedVoyage.path[nextIdx];
      setShipPos([lerp(p1[0], p2[0], t), lerp(p1[1], p2[1], t)]);

      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [selectedVoyage]);

  return (
    <Box sx={{ p: { xs: 1, md: 3 }, background: "radial-gradient(circle, #f8fbff 0%, #e3ecf5 100%)", minHeight: "100vh" }}>
      
      {/* HEADER */}
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <IconButton onClick={onBack} sx={{ bgcolor: "white", boxShadow: 2 }}>
            <ArrowBackIcon fontSize="small" />
          </IconButton>
          <Typography variant="h4" sx={{ fontWeight: 900, color: "#1a237e" }}>Морские Экспедиции</Typography>
        </Stack>
        
        <Button 
          variant="contained" 
          startIcon={<QuizIcon />}
          onClick={() => setIsQuizOpen(true)}
          sx={{ borderRadius: "12px", bgcolor: "#1a237e", fontWeight: 700, textTransform: "none" }}
        >
          Проверить знания
        </Button>
      </Stack>

      {/* BUTTONS */}
      <Stack direction="row" spacing={1.5} sx={{ mb: 4, flexWrap: "wrap", gap: 1.5, justifyContent: "center" }}>
        {voyagesData.map((v) => (
          <Button
            key={v.id}
            variant="contained"
            onClick={() => handleSelect(v)}
            sx={{
              borderRadius: "12px", px: 3, fontWeight: 700, textTransform: "none",
              bgcolor: selectedVoyage?.id === v.id ? v.color : "white",
              color: selectedVoyage?.id === v.id ? "white" : "#455a64",
              "&:hover": { bgcolor: v.color, color: "white" }
            }}
          >
            {v.name}
          </Button>
        ))}
      </Stack>

      <Box sx={{ position: "relative", maxWidth: "1300px", margin: "0 auto" }}>
        <Paper elevation={0} sx={{ borderRadius: "40px", overflow: "hidden", bgcolor: "#c7f2f8", border: "8px solid white", boxShadow: "0 30px 60px rgba(0,0,0,0.12)", height: { xs: "450px", md: "600px" } }}>
          <ComposableMap projection="geoEqualEarth" projectionConfig={{ scale: 160 }} style={{ width: "100%", height: "100%" }}>
            <ZoomableGroup center={selectedVoyage?.mapCenter || [15, 0]} zoom={selectedVoyage?.mapZoom || 1} disablePanning>
              <Geographies geography={geoUrl}>
                {({ geographies }) => geographies.map((geo) => (
                  <Geography key={geo.rsmKey} geography={geo} fill="#fdfdfd" stroke="#d1e3e7" strokeWidth={0.5} style={{ default: { outline: "none" } }} />
                ))}
              </Geographies>
              {selectedVoyage && (
                <>
                  <Line coordinates={selectedVoyage.path} stroke={selectedVoyage.color} strokeWidth={4} strokeLinecap="round" strokeDasharray="12 6" component={motion.path} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 4 }} />
                  {selectedVoyage.path.map((coord, i) => (
                    <Marker key={i} coordinates={coord}><circle r={3.5} fill={selectedVoyage.color} stroke="white" strokeWidth={1} /></Marker>
                  ))}
                  <Marker coordinates={shipPos}>
                    <motion.text fontSize="28px" style={{ filter: "drop-shadow(0px 4px 4px rgba(0,0,0,0.2))" }} animate={{ y: [0, -3, 0] }} transition={{ duration: 2, repeat: Infinity }}>⛵</motion.text>
                  </Marker>
                </>
              )}
            </ZoomableGroup>
          </ComposableMap>
        </Paper>

        {/* FLOATING CARD WITH READ MORE */}
        <AnimatePresence mode="wait">
          {selectedVoyage && (
            <motion.div key={selectedVoyage.id} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }} style={{ position: "absolute", top: 24, right: 24, width: "340px", zIndex: 10 }}>
              <Card sx={{ borderRadius: "30px", boxShadow: 10, backdropFilter: "blur(16px)", background: "rgba(255,255,255,0.9)", borderTop: `8px solid ${selectedVoyage.color}` }}>
                <CardContent>
                  <Typography sx={{ fontSize: "0.7rem", fontWeight: 900, color: selectedVoyage.color }}>{selectedVoyage.year} ГОД</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 900, mb: 1, color: "#1a237e" }}>{selectedVoyage.name}</Typography>
                  
                  <Typography variant="body2" sx={{ color: "#455a64", mb: 1 }}>{selectedVoyage.description}</Typography>
                  
                  <AnimatePresence>
                    {expanded && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                        <Typography variant="body2" sx={{ mt: 1, fontStyle: 'italic', borderLeft: `2px solid ${selectedVoyage.color}`, pl: 1.5, color: "#546e7a" }}>
                          {selectedVoyage.fullDescription}
                        </Typography>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button size="small" onClick={() => setExpanded(!expanded)} sx={{ textTransform: 'none', fontWeight: 800, color: selectedVoyage.color, p: 0, mt: 1, mb: 2 }}>
                    {expanded ? "Свернуть" : "Читать далее..."}
                  </Button>

                  <Divider sx={{ mb: 1.5 }} />
                  <Stack direction="row" justifyContent="space-between">
                    <Typography sx={{ fontWeight: 700, fontSize: '0.85rem' }}>🚢 {selectedVoyage.ship}</Typography>
                    <Typography>{"⭐".repeat(selectedVoyage.difficulty)}</Typography>
                  </Stack>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </Box>

      {/* QUIZ MODAL */}
      <Modal open={isQuizOpen} onClose={() => setIsQuizOpen(false)} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 2 }}>
         <QuizComponent onClose={() => setIsQuizOpen(false)} />
      </Modal>
    </Box>
  );
};

// Простой под-компонент для теста
const QuizComponent = ({ onClose }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (ans) => {
    if (ans === quizData[step].correctAnswer) setScore(s => s + 1);
    if (step < quizData.length - 1) setStep(s => s + 1);
    else setFinished(true);
  };

  return (
    <Paper sx={{ p: 4, borderRadius: '30px', maxWidth: 450, width: '100%', textAlign: 'center' }}>
      {!finished ? (
        <>
          <Typography variant="h6" sx={{ fontWeight: 800, mb: 3 }}>{quizData[step].question}</Typography>
          <Stack spacing={2}>
            {quizData[step].options.map(opt => (
              <Button key={opt} variant="outlined" onClick={() => handleAnswer(opt)} sx={{ borderRadius: '12px', py: 1.5, fontWeight: 700 }}>{opt}</Button>
            ))}
          </Stack>
        </>
      ) : (
        <>
          <Typography variant="h4" sx={{ mb: 2 }}>🏁</Typography>
          <Typography variant="h5" sx={{ fontWeight: 900 }}>Ваш результат: {score} / {quizData.length}</Typography>
          <Button variant="contained" onClick={onClose} sx={{ mt: 3, borderRadius: '12px', px: 4 }}>Закрыть</Button>
        </>
      )}
    </Paper>
  );
};

export default ExpeditionMap;