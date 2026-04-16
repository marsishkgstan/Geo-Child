/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import { Box, Typography, Button, Paper, Zoom } from "@mui/material";
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { TouchBackend } from 'react-dnd-touch-backend';
import { isMobile } from 'react-device-detect';

import worldMapImg from "../../assets/Puzzle_world.png";
import worldMapProImg from "../../assets/Puzzle_world_pro.png";

// УЛЬТРА-КОРРЕКЦИЯ: Азия уменьшена, Европа увеличена
const continents = [
  { 
    id: "na", name: "Северная Америка", 
    top: "17%", left: "9%", width: "30%", height: "50%", 
    bgSize: "370%", bgPos: "15% 42%" // Мексика видна, Швеция отрезана
  },
  { 
    id: "sa", name: "Южная Америка", 
    top: "48%", left: "24%", width: "18%", height: "40%", 
    bgSize: "450%", bgPos: "27% 92%" 
  },
  { 
    id: "af", name: "Африка", 
    top: "38%", left: "43%", width: "18%", height: "42%", 
    bgSize: "600%", bgPos: "50% 70%" 
  },
  { 
    id: "eu", name: "Европа", 
    top: "14%", left: "46%", width: "14%", height: "22%", 
    // УЛЬТРА-ЗУМ: Масштаб 1600% и точная центрировка на центр Европы
    bgSize: "400%", bgPos: "49.5% 14%" 
  },
  { 
    id: "as", name: "Азия", 
    top: "10%", left: "60%", width: "25%", height: "45%", 
    // АНТИ-ХАОС: Масштаб 195% и сильный сдвиг вправо (98%), чтобы скрыть Европу и Океанию
    bgSize: "400%", bgPos: "78% 25%" 
  },
  { 
    id: "oc", name: "Океания", 
    top: "45%", left: "74%", width: "21%", height: "32%", 
    bgSize: "350%", bgPos: "96% 94%" 
  }
];
const continentColors = {
  na: "#FF6B6B", sa: "#4ECDC4", af: "#FFD93D", 
  eu: "#6BCB77", as: "#FF8C42", oc: "#9B59B6"
};

function PuzzlePiece({ continent, isPlaced, isSelected, onSelect }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'continent',
    item: { ...continent, type: 'continent' },
    collect: (monitor) => ({ isDragging: monitor.isDragging() }),
    canDrag: !isPlaced
  }), [continent, isPlaced]);

  return (
    <Button
      ref={drag}
      variant="contained"
      disabled={isPlaced}
      onClick={() => !isPlaced && onSelect(continent)}
      sx={{
        opacity: isDragging ? 0.4 : 1,
        borderRadius: "20px",
        px: 4, py: 2,
        minWidth: '160px',
        textTransform: 'none',
        background: isPlaced 
          ? `linear-gradient(45deg, #81C784 30%, #A5D6A7 90%)`
          : isSelected 
            ? `linear-gradient(45deg, #455a64 30%, #78909c 90%)`
            : `linear-gradient(45deg, ${continentColors[continent.id]} 30%, #FFB74D 90%)`,
        color: 'white',
        fontWeight: '900',
        transition: '0.3s ease',
        boxShadow: isSelected ? '0 0 25px rgba(0,0,0,0.4)' : '0 6px 12px rgba(0,0,0,0.15)',
        '&:hover': { transform: 'scale(1.08)' },
        "&.Mui-disabled": { color: "#1B5E20", opacity: 0.9 }
      }}
    >
      {continent.name} {isPlaced && '✓'}
    </Button>
  );
}

function DropZone({ continent, onDrop, isError, isPlaced, children }) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'continent',
    drop: (item) => onDrop(item, continent),
    collect: (monitor) => ({ isOver: monitor.isOver(), canDrop: monitor.canDrop() }),
  }), [continent, onDrop]);

  return (
    <Box
      ref={drop}
      onClick={() => !isPlaced && onDrop({ id: null }, continent)}
      sx={{
        position: "absolute",
        top: continent.top,
        left: continent.left,
        width: continent.width,
        height: continent.height,
        border: isError ? '4px solid #f44336' : isPlaced ? 'none' : '2px dashed rgba(255,255,255,0.5)',
        borderRadius: "20px",
        zIndex: isOver ? 25 : 10,
        backgroundColor: isOver && canDrop ? 'rgba(255,255,255,0.2)' : 'transparent',
      }}
    >
      {children}
    </Box>
  );
}

function WorldMapPuzzle() {
  const [placed, setPlaced] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [isExamMode, setIsExamMode] = useState(false);
  // eslint-disable-next-line no-unused-vars
  const [showVictory, setShowVictory] = useState(false);

  useEffect(() => {
    if (placed.length === continents.length) {
      setShowVictory(true);
      setMessage(isExamMode ? "🏆 ГЕНИАЛЬНО!" : "🌟 МОЛОДЕЦ! ТЕПЕРЬ СЛОЖНЫЙ РЕЖИМ!");
      setTimeout(() => {
        if (!isExamMode) {
            setPlaced([]);
            setIsExamMode(true);
        }
        setShowVictory(false);
      }, 4000);
    }
  }, [placed, isExamMode]);

  const handleDrop = (dropped, target) => {
    if (!dropped?.id) {
        setMessage(`Это ${target.name}`);
        setTimeout(() => setMessage(""), 2000);
        return;
    }
    if (placed.includes(target.id)) return;

    if (dropped.id === target.id) {
      setPlaced([...placed, target.id]);
      setScore(prev => prev + (isExamMode ? 50 : 20));
      setSelected(null);
      setMessage("✅ Правильно!");
      setTimeout(() => setMessage(""), 2000);
    } else {
      setMessage("❌ Попробуй еще раз!");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  return (
    <DndProvider backend={isMobile ? TouchBackend : HTML5Backend}>
      <Box sx={{ p: 4, textAlign: "center", minHeight: "100vh", bgcolor: isExamMode ? '#102027' : '#f5f7fa' }}>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 4, maxWidth: 1000, mx: 'auto' }}>
          <Paper elevation={4} sx={{ p: 2, borderRadius: '20px' }}>
            <Typography variant="h6" sx={{ fontWeight: 900 }}>Счёт: {score}</Typography>
          </Paper>
          <Typography variant="h4" sx={{ fontWeight: 900, color: isExamMode ? '#fff' : '#1a237e' }}>
            ГРУППА 6-9 ЛЕТ
          </Typography>
          <Button variant="outlined" onClick={() => { setPlaced([]); setScore(0); setIsExamMode(false); }}>Сброс</Button>
        </Box>

        <Box sx={{ position: "relative", width: "100%", maxWidth: 1000, mx: "auto", mb: 6 }}>
          <Paper elevation={20} sx={{ position: "relative", borderRadius: "40px", overflow: "hidden", border: '10px solid #fff' }}>
            <img src={isExamMode ? worldMapProImg : worldMapImg} alt="map" style={{ width: "100%", opacity: isExamMode ? 1 : 0.4 }} />
            
            {continents.map((c) => (
              <DropZone key={c.id} continent={c} onDrop={handleDrop} isPlaced={placed.includes(c.id)}>
                <Zoom in={placed.includes(c.id)}>
                  <Box sx={{
                    width: "100%", height: "100%",
                    backgroundImage: `url(${worldMapImg})`,
                    backgroundSize: c.bgSize, 
                    backgroundPosition: c.bgPos,
                    backgroundRepeat: "no-repeat",
                    borderRadius: "15px",
                    boxShadow: `inset 0 0 20px ${continentColors[c.id]}`,
                  }} />
                </Zoom>
              </DropZone>
            ))}
          </Paper>
          {message && <Typography variant="h5" sx={{ mt: 3, fontWeight: 900, color: '#1a237e' }}>{message}</Typography>}
        </Box>

        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap", p: 4, bgcolor: 'rgba(255,255,255,0.5)', borderRadius: '40px' }}>
          {continents.map((c) => (
            <PuzzlePiece key={c.id} continent={c} isPlaced={placed.includes(c.id)} isSelected={selected?.id === c.id} onSelect={setSelected} />
          ))}
        </Box>
      </Box>
    </DndProvider>
  );
}

export default WorldMapPuzzle;