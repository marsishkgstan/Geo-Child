import React, { useState, useEffect } from "react";
import { collection, getDocs, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../services/firebase";
import { Typography, Box, Grid, Button, Paper, CircularProgress, Container, Fade, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function PanoramaExpedition() {
  const navigate = useNavigate();
  const [locations, setLocations] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState({ show: false, correct: false });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "panoramas"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setLocations(data.sort(() => Math.random() - 0.5));
      } catch (error) { console.error(error); } finally { setLoading(false); }
    };
    fetchData();
  }, []);

  // ФУНКЦИЯ СОХРАНЕНИЯ В FIREBASE
  const saveResultToFirebase = async (finalScore) => {
    try {
      await addDoc(collection(db, "testResults"), {
        studentEmail: "artyom@mail.com", // Здесь будет email из твоего Auth
        testName: "Панорамная экспедиция",
        score: finalScore,
        total: locations.length,
        ageGroup: "9-12",
        timestamp: serverTimestamp()
      });
    } catch (e) { console.error("Ошибка сохранения:", e); }
  };

  const handleAnswer = (option) => {
    if (selectedOption || isFinished) return;
    const correct = option === locations[currentIndex].country;
    setSelectedOption(option);
    if (correct) { setScore(prev => prev + 1); setFeedback({ show: true, correct: true }); }
    else { setFeedback({ show: true, correct: false }); }

    setTimeout(() => {
      setFeedback({ show: false, correct: false });
      setSelectedOption(null);
      if (currentIndex + 1 < locations.length) {
        setCurrentIndex(prev => prev + 1);
      } else {
        saveResultToFirebase(correct ? score + 1 : score); // Сохраняем перед финалом
        setIsFinished(true);
      }
    }, 2000);
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (isFinished) return (
    <Container maxWidth="sm" sx={{ mt: 5, textAlign: 'center' }}>
      <Paper elevation={10} sx={{ p: 6, borderRadius: '30px' }}>
        <Typography variant="h1">🏆</Typography>
        <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>Экспедиция завершена!</Typography>
        <Typography variant="h5" sx={{ mb: 4 }}>Результат: {score} из {locations.length}</Typography>
        <Button variant="contained" fullWidth onClick={() => navigate('/student')} sx={{ py: 2, borderRadius: '15px' }}>Вернуться в кабинет</Button>
      </Paper>
    </Container>
  );

  const current = locations[currentIndex];
  return (
    <Container maxWidth="lg" sx={{ py: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Typography>Локация {currentIndex + 1} / {locations.length}</Typography>
        <Typography>Счет: {score}</Typography>
      </Box>
      <Paper elevation={4} sx={{ borderRadius: '25px', overflow: 'hidden', mb: 4, height: 450 }}>
        <Box component="img" src={current.imageUrl} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </Paper>
      {feedback.show && <Alert severity={feedback.correct ? "success" : "error"} sx={{ mb: 2 }}>{feedback.correct ? "Правильно!" : `Ошибка! Это ${current.country}`}</Alert>}
      <Grid container spacing={2}>
        {current.option?.map((opt) => (
          <Grid item xs={6} key={opt}>
            <Button fullWidth variant="contained" onClick={() => handleAnswer(opt)} disabled={!!selectedOption} sx={{ py: 2, borderRadius: '15px' }}>{opt}</Button>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}