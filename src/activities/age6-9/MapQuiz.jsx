import { useState } from "react";
import { quiz } from "./mapQuizData"; 
import {
  Box,
  Typography,
  Button,
  Paper,
  LinearProgress,
  Fade,
  CircularProgress
} from "@mui/material";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../services/firebase"; 

import styles from "./WorldMapLesson.module.css"; 

function MapQuiz() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleAnswer = async (option) => {
    const isCorrect = option === quiz[step].answer;
    const currentScore = isCorrect ? score + 1 : score;
    
    if (isCorrect) setScore(prev => prev + 1);

    if (step < quiz.length - 1) {
      setStep(prev => prev + 1);
    } else {
      setFinished(true);
      setIsSaving(true);
      try {
        // ВАЖНО: Используем ту же коллекцию "testResults" и те же ключи
        await addDoc(collection(db, "testResults"), {
          studentEmail: "student_junior@mail.com", // Позже привяжем к Auth
          testName: "Викторина: Животные мира",
          score: currentScore,
          total: quiz.length,
          ageGroup: "6-9",          // Метка для учителя
          timestamp: serverTimestamp() // Время прохождения
        });
      } catch (e) {
        console.error("Ошибка сохранения:", e);
      } finally {
        setIsSaving(false);
      }
    }
  };

  if (finished) {
    return (
      <Box className={styles.container} sx={{ textAlign: 'center', mt: 10 }}>
        <Fade in={true} timeout={800}>
          <Paper sx={{ p: 5, borderRadius: '20px', maxWidth: 500, mx: 'auto', boxShadow: 5 }}>
            <Typography variant="h2" sx={{ mb: 2 }}>🌟</Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Тест завершен!</Typography>
            <Typography variant="h5" sx={{ my: 3, color: '#5d4037' }}>
              Твой результат: {score} из {quiz.length}
            </Typography>
            {isSaving && <CircularProgress size={24} sx={{ mb: 2 }} />}
            <Button 
              variant="contained" 
              fullWidth
              onClick={() => window.location.reload()} 
              sx={{ py: 1.5, borderRadius: '12px', bgcolor: '#8d6e63', '&:hover': { bgcolor: '#5d4037' } }}
            >
              Попробовать снова
            </Button>
          </Paper>
        </Fade>
      </Box>
    );
  }

  const currentQuestion = quiz[step];

  return (
    <Box className={styles.container} sx={{ p: 4 }}>
      <Typography variant="h4" align="center" sx={{ mb: 4, color: '#5d4037', fontWeight: 'bold' }}>
        Викторина: Животные мира
      </Typography>
      
      <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto', borderRadius: '25px', boxShadow: 10 }}>
        <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="body2" color="text.secondary">Вопрос {step + 1} из {quiz.length}</Typography>
          <Typography variant="body2" sx={{ color: '#8d6e63', fontWeight: 'bold' }}>Счет: {score}</Typography>
        </Box>

        <LinearProgress 
          variant="determinate" 
          value={((step + 1) / quiz.length) * 100} 
          sx={{ mb: 4, height: 12, borderRadius: 6, bgcolor: '#efebe9', '& .MuiLinearProgress-bar': { bgcolor: '#8d6e63' } }} 
        />
        
        {currentQuestion?.image && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
            <Box 
              component="img"
              src={currentQuestion.image} 
              alt="Animal" 
              sx={{ width: '180px', height: '180px', objectFit: 'contain', transition: '0.3s', '&:hover': { transform: 'scale(1.1)' } }} 
            />
          </Box>
        )}

        <Typography variant="h5" sx={{ mb: 4, textAlign: 'center', color: '#5d4037', fontWeight: '500' }}>
          {currentQuestion?.question}
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {currentQuestion?.options.map((opt) => (
            <Button 
              key={opt} 
              variant="outlined" 
              onClick={() => handleAnswer(opt)}
              sx={{ 
                borderRadius: '15px', 
                py: 2, 
                fontSize: '1.1rem',
                color: '#5d4037', 
                borderWidth: '2px',
                borderColor: '#d7ccc8',
                '&:hover': { bgcolor: '#f5f5f5', borderColor: '#8d6e63', borderWidth: '2px' } 
              }}
            >
              {opt}
            </Button>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}

export default MapQuiz;