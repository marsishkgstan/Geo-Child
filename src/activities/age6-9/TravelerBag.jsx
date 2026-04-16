import React, { useState, useMemo } from "react";
import {
  Box, Typography, Container, Grid, Paper, Button, 
  Tooltip, Zoom, LinearProgress, Alert
} from "@mui/material";

const levels = [
  {
    title: "Миссия: Амазония 🌿",
    color: "#2E7D32",
    bg: "linear-gradient(180deg, #f0fdf4 0%, #dcfce7 100%)",
    items: {
      raincoat: { name: "Дождевик", hint: "Ливни!", url: "https://img.icons8.com/?size=100&id=V9kLZz5xTBCN&format=png", correct: true },
      boots: { name: "Сапоги", hint: "Грязь!", url: "https://img.icons8.com/?size=100&id=HEzHV95smi7b&format=png", correct: true },
      spray: { name: "Спрей", hint: "От насекомых!", url: "https://img.icons8.com/?size=100&id=2187&format=png", correct: true },
      machete: { name: "Мачете", hint: "Джунгли!", url: "https://img.icons8.com/?size=100&id=s3787iWzutUG&format=png", correct: true },
      ushanka: { name: "Ушанка", hint: "Жарко!", url: "https://img.icons8.com/ios7/1200/ushanka.jpg", correct: false },
      valenki: { name: "Валенки", hint: "Это снег!", url: "https://img.icons8.com/?size=100&id=WRdq3twSXX5R&format=png", correct: false },
      sled: { name: "Санки", hint: "Нет снега!", url: "https://img.icons8.com/?size=100&id=80856&format=png", correct: false },
      fins: { name: "Ласты", hint: "Не бассейн!", url: "https://img.icons8.com/?size=100&id=qjj4O2zb46GP&format=png", correct: false },
      panama: { name: "Панама", hint: "Это пустыня!", url: "https://img.icons8.com/?size=100&id=fOoUz3fKIsdz&format=png", correct: false },
      flask: { name: "Фляга", hint: "Для Сахары!", url: "https://images.icon-icons.com/2596/PNG/512/flask_icon_155384.png", correct: false }
    }
  },
  {
    title: "Миссия: Сахара 🏜️",
    color: "#E65100",
    bg: "linear-gradient(180deg, #fff3e0 0%, #ffe0b2 100%)",
    items: {
      flask: { name: "Фляга", hint: "Нужна вода!", url: "https://images.icon-icons.com/2596/PNG/512/flask_icon_155384.png", correct: true },
      panama: { name: "Панама", hint: "От солнца!", url: "https://img.icons8.com/?size=100&id=fOoUz3fKIsdz&format=png", correct: true },
      glasses: { name: "Очки", hint: "Песок и свет!", url: "https://img.icons8.com/?size=100&id=vWRHKKc96xoP&format=png", correct: true },
      sunscreen: { name: "Крем", hint: "Не сгореть!", url: "https://img.icons8.com/?size=100&id=114318&format=png", correct: true },
      boots: { name: "Сапоги", hint: "Жарко!", url: "https://img.icons8.com/?size=100&id=HEzHV95smi7b&format=png", correct: false },
      mittens: { name: "Варежки", hint: "Руки вспотеют!", url: "https://img.icons8.com/?size=100&id=Or1yqzlcBUEm&format=png", correct: false },
      sled: { name: "Санки", hint: "Нет снега!", url: "https://img.icons8.com/?size=100&id=80856&format=png", correct: false },
      machete: { name: "Мачете", hint: "Нет лиан!", url: "https://img.icons8.com/?size=100&id=s3787iWzutUG&format=png", correct: false }
    }
  },
  {
    title: "Миссия: Сибирь ❄️",
    color: "#01579B",
    bg: "linear-gradient(180deg, #e3f2fd 0%, #bbdefb 100%)",
    items: {
      ushanka: { name: "Ушанка", hint: "Греем уши!", url: "https://img.icons8.com/ios7/1200/ushanka.jpg", correct: true },
      valenki: { name: "Валенки", hint: "Тепло!", url: "https://img.icons8.com/?size=100&id=WRdq3twSXX5R&format=png", correct: true },
      mittens: { name: "Варежки", hint: "Для рук!", url: "https://img.icons8.com/?size=100&id=Or1yqzlcBUEm&format=png", correct: true },
      thermos: { name: "Термос", hint: "Чай!", url: "https://img.icons8.com/?size=100&id=M1jUOmGSw8R1&format=png", correct: true },
      panama: { name: "Панама", hint: "Холодно!", url: "https://img.icons8.com/?size=100&id=fOoUz3fKIsdz&format=png", correct: false },
      fins: { name: "Ласты", hint: "Лед!", url: "https://img.icons8.com/?size=100&id=qjj4O2zb46GP&format=png", correct: false },
      spray: { name: "Спрей", hint: "Нет комаров!", url: "https://img.icons8.com/?size=100&id=2187&format=png", correct: false },
      raincoat: { name: "Дождевик", hint: "Нужна куртка!", url: "https://img.icons8.com/?size=100&id=V9kLZz5xTBCN&format=png", correct: false }
    }
  }
];

function TravelerBag() {
  const [levelIdx, setLevelIdx] = useState(0);
  const [packed, setPacked] = useState([]);
  const [state, setState] = useState("playing");

  const level = levels[levelIdx];
  const items = level.items;

  // Перемешиваем ключи предметов только при смене уровня
  const shuffledKeys = useMemo(() => {
    // eslint-disable-next-line react-hooks/purity
    return Object.keys(items).sort(() => Math.random() - 0.5);
  }, [levelIdx, items]);

  const correctIds = Object.keys(items).filter(id => items[id].correct);

  const handleClick = (id) => {
    if (state === "win") return;
    setState("playing");
    setPacked(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const check = () => {
    const success = correctIds.every(id => packed.includes(id)) && packed.length === correctIds.length;
    setState(success ? "win" : "error");
  };

  const nextLevel = () => {
    if (levelIdx < levels.length - 1) {
      setLevelIdx(prev => prev + 1);
      setPacked([]);
      setState("playing");
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", background: level.bg, py: 4 }}>
      <Container maxWidth="lg">
        {/* HEADER */}
        <Box sx={{ p: 3, mb: 4, borderRadius: "40px", textAlign: "center", bgcolor: "rgba(255,255,255,0.85)", border: `5px solid ${level.color}` }}>
          <Typography variant="h3" sx={{ fontWeight: 900, color: level.color }}>{level.title}</Typography>
          <Typography sx={{ mt: 1 }}>Собери правильный набор вещей для путешествия</Typography>
          <LinearProgress 
            variant="determinate" 
            value={(packed.filter(id => items[id].correct).length / correctIds.length) * 100} 
            sx={{ mt: 2, height: 12, borderRadius: 10, bgcolor: "#eee", "& .MuiLinearProgress-bar": { bgcolor: level.color } }} 
          />
        </Box>

        <Grid container spacing={3}>
          {/* LEFT — BAG */}
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3, borderRadius: "30px", border: `6px dashed ${level.color}`, bgcolor: "white", minHeight: "450px", display: "flex", flexDirection: "column", alignItems: "center" }}>
              <Typography variant="h4" sx={{ mb: 2, fontWeight: 700 }}>🎒 Чемодан</Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5, justifyContent: "center", minHeight: "200px", mb: 3 }}>
                {packed.length === 0 ? (
                  <Typography sx={{ color: "#999", mt: 4 }}>Нажми на предмет справа</Typography>
                ) : (
                  packed.map(id => (
                    <Zoom in key={id}>
                      <Box sx={{ p: 1, borderRadius: "12px", bgcolor: "#f5f5f5", border: state === "error" && !items[id].correct ? "3px solid red" : "none" }}>
                        <img src={items[id].url} width={50} alt="" />
                      </Box>
                    </Zoom>
                  ))
                )}
              </Box>

              {state === "error" && <Alert severity="error" sx={{ mb: 2, width: "100%" }}>Есть лишние предметы!</Alert>}
              {state === "win" && <Alert severity="success" sx={{ mb: 2, width: "100%" }}>Отлично! Ты всё собрал правильно 🎉</Alert>}

              {state === "win" && levelIdx < levels.length - 1 ? (
                <Button variant="contained" fullWidth onClick={nextLevel} sx={{ borderRadius: "20px", py: 1.5, fontWeight: 800, bgcolor: "#4CAF50" }}>СЛЕДУЮЩИЙ УРОВЕНЬ</Button>
              ) : (
                <Button variant="contained" fullWidth onClick={check} disabled={packed.length === 0} sx={{ borderRadius: "20px", py: 1.5, fontWeight: 800, bgcolor: level.color }}>Проверить</Button>
              )}
            </Paper>
          </Grid>

          {/* RIGHT — ITEMS (Randomized) */}
          <Grid item xs={12} md={7}>
            <Paper sx={{ p: 3, borderRadius: "30px", bgcolor: "rgba(255,255,255,0.85)" }}>
              <Typography variant="h4" sx={{ mb: 3, textAlign: "center", fontWeight: 700 }}>📦 Предметы</Typography>
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2 }}>
                {shuffledKeys.map((id) => {
                  const item = items[id];
                  const active = packed.includes(id);
                  const wrong = state === "error" && active && !item.correct;
                  return (
                    <Tooltip title={item.hint} arrow key={id}>
                      <Paper
                        onClick={() => handleClick(id)}
                        sx={{
                          p: 1.5, borderRadius: "20px", textAlign: "center", cursor: "pointer", transition: "0.2s",
                          border: wrong ? "3px solid #f44336" : (active ? `3px solid ${level.color}` : "1px solid #e0e0e0"),
                          bgcolor: wrong ? "#ffebee" : "white",
                          "&:hover": { transform: "translateY(-4px)", boxShadow: 3 }
                        }}
                      >
                        <img src={item.url} width={55} alt={item.name} />
                        <Typography sx={{ mt: 1, fontWeight: 600, fontSize: "0.9rem" }}>{item.name}</Typography>
                      </Paper>
                    </Tooltip>
                  );
                })}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default TravelerBag;