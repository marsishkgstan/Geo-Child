import React, { useState, useEffect } from "react";
import { db, auth } from "../services/firebase"; 
import { collection, getDocs, query, orderBy, addDoc } from "firebase/firestore";
import { 
  Box, Typography, Button, Paper, Radio, 
  RadioGroup, FormControlLabel, CircularProgress, 
  Container, LinearProgress 
} from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from "react-router-dom";

function QuizPage() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const q = query(collection(db, "linguo_questions"), orderBy("order", "asc"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setQuestions(data);
      } catch (error) {
        console.error("Ошибка загрузки:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  const handleNext = async () => {
    const isCorrect = selectedAnswer === questions[currentStep].correct;
    const finalScore = isCorrect ? score + 1 : score;

    if (isCorrect) setScore(finalScore);

    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
      setSelectedAnswer(null);
    } else {
      setIsFinished(true);
      // Сохраняем результат в Firestore
      try {
        await addDoc(collection(db, "quizResults"), {
          userEmail: auth.currentUser?.email || "student@geochild.com",
          score: finalScore,
          total: questions.length,
          date: new Date().toISOString(),
          topic: "Народы и языки Мира"
        });
      } catch (e) {
        console.error("Ошибка сохранения результата:", e);
      }
    }
  };

  if (loading) return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 20 }}>
      <CircularProgress size={60} />
      <Typography sx={{ mt: 2 }}>Загрузка теста из облака...</Typography>
    </Box>
  );

  if (isFinished) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8 }}>
        <Paper elevation={6} sx={{ p: 5, textAlign: 'center', borderRadius: '40px', border: '4px solid #3f51b5' }}>
          <Typography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>🎉 Готово!</Typography>
          <Typography variant="h5" sx={{ mb: 4 }}>Твой результат:</Typography>
          <Typography variant="h1" sx={{ color: '#3f51b5', fontWeight: 900, mb: 4 }}>
            {score}<span style={{ fontSize: '2rem', color: '#666' }}>/{questions.length}</span>
          </Typography>
          <Button fullWidth variant="contained" size="large" onClick={() => window.location.reload()} sx={{ borderRadius: '20px', py: 2 }}>
            Пройти еще раз
          </Button>
          <Button fullWidth variant="text" sx={{ mt: 2 }} onClick={() => navigate(-1)}>
            В главное меню
          </Button>
        </Paper>
      </Container>
    );
  }

  const currentQ = questions[currentStep];
  const progress = (currentStep / questions.length) * 100;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>Назад</Button>
        <Typography variant="h5" sx={{ ml: 2, fontWeight: 800, color: '#1a237e' }}>Тестирование</Typography>
      </Box>

      <Box sx={{ width: '100%', mb: 4 }}>
        <LinearProgress variant="determinate" value={progress} sx={{ height: 10, borderRadius: 5 }} />
        <Typography variant="caption" sx={{ mt: 1, display: 'block', textAlign: 'right' }}>
          Вопрос {currentStep + 1} из {questions.length}
        </Typography>
      </Box>
      
      <Paper elevation={3} sx={{ p: { xs: 3, md: 5 }, borderRadius: '30px' }}>
        {currentQ.imageUrl && (
          <Box sx={{ width: '100%', height: 250, mb: 3, borderRadius: '20px', overflow: 'hidden' }}>
            <img src={currentQ.imageUrl} alt="quiz" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </Box>
        )}
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 700 }}>{currentQ.q}</Typography>
        <RadioGroup value={selectedAnswer} onChange={(e) => setSelectedAnswer(parseInt(e.target.value))}>
          {currentQ.options.map((opt, index) => (
            <Paper key={index} elevation={0} sx={{ mb: 2, border: '2px solid', borderColor: selectedAnswer === index ? '#3f51b5' : '#f0f0f0', borderRadius: '15px' }}>
              <FormControlLabel value={index} control={<Radio />} label={opt} sx={{ width: '100%', m: 0, p: 2 }} />
            </Paper>
          ))}
        </RadioGroup>
        <Button fullWidth variant="contained" size="large" disabled={selectedAnswer === null} onClick={handleNext} sx={{ mt: 4, py: 2, borderRadius: '15px' }}>
          {currentStep + 1 === questions.length ? "Завершить" : "Далее"}
        </Button>
      </Paper>
    </Container>
  );
}

export default QuizPage;