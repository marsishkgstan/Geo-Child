import React, { useState, useEffect } from 'react';
import { 
  Box, Container, Typography, Button, Grid, 
  Card, CardContent, LinearProgress, Fade, Zoom, Stack, 
  Paper, IconButton, Badge
} from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ReplayIcon from '@mui/icons-material/Replay';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import SendIcon from '@mui/icons-material/Send';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { flagsData } from "../../data/flagsData"; 
import { db } from "../../services/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// Стили для анимации встряхивания при ошибке
const shakeAnimation = {
  '@keyframes shake': {
    '0%, 100%': { transform: 'translateX(0)' },
    '25%': { transform: 'translateX(-10px)' },
    '75%': { transform: 'translateX(10px)' },
  }
};

const FlagQuiz = ({ onBack, user }) => {
  const [questions, setQuestions] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    generateQuiz();
  }, []);

  const generateQuiz = () => {
    const allFlags = flagsData.flatMap(group => group.flags);
    const shuffled = [...allFlags].sort(() => 0.5 - Math.random()).slice(0, 15);
    
    const quizQuestions = shuffled.map(flag => {
      const distractors = allFlags
        .filter(f => f.country !== flag.country)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(f => f.country);
      
      return {
        image: flag.img,
        correctAnswer: flag.country,
        options: [...distractors, flag.country].sort(() => 0.5 - Math.random())
      };
    });

    setQuestions(quizQuestions);
    setCurrentStep(0);
    setScore(0);
    setShowResult(false);
    setSent(false);
    setSelectedAnswer(null);
  };

  const handleAnswer = (option) => {
    if (selectedAnswer) return;
    
    setSelectedAnswer(option);
    const isCorrect = option === questions[currentStep].correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500); // Немного увеличили время, чтобы игрок увидел результат
  };

  const sendResultToTeacher = async () => {
    setIsSending(true);
    try {
      await addDoc(collection(db, "quiz_results"), {
        studentName: user?.displayName || "Анонимный исследователь",
        studentEmail: user?.email || "unknown",
        score: score,
        totalQuestions: 15,
        quizName: "Код Флага",
        ageGroup: "12-15",
        timestamp: serverTimestamp()
      });
      setSent(true);
    } catch (error) {
      console.error("Ошибка при отправке: ", error);
    } finally {
      setIsSending(false);
    }
  };

  if (questions.length === 0) return null;
  const currentQ = questions[currentStep];
  const progress = ((currentStep + 1) / questions.length) * 100;

  if (showResult) {
    return (
      <Box sx={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        background: 'linear-gradient(135deg, #1a237e 0%, #3949ab 100%)',
        py: 4 
      }}>
        <Container maxWidth="sm">
          <Zoom in={true} style={{ transitionDelay: '300ms' }}>
            <Paper sx={{ 
              borderRadius: '40px', 
              p: { xs: 3, md: 5 }, 
              textAlign: 'center',
              boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
            }}>
              <EmojiEventsIcon sx={{ fontSize: 80, color: '#fbc02d', mb: 2 }} />
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 1, color: '#1a237e' }}>Результат</Typography>
              <Typography variant="h6" sx={{ color: 'text.secondary', mb: 4 }}>Отличная работа, исследователь!</Typography>
              
              <Box sx={{ 
                display: 'inline-block', 
                bgcolor: '#f5f5f5', 
                borderRadius: '30px', 
                px: 6, py: 3, mb: 4,
                border: '4px solid #1a237e'
              }}>
                <Typography variant="h1" sx={{ color: '#1a237e', fontWeight: 900 }}>
                  {score}<Typography component="span" variant="h3" sx={{ opacity: 0.5 }}>/15</Typography>
                </Typography>
              </Box>
              
              <Stack spacing={2}>
                {!sent ? (
                  <Button 
                    variant="contained" 
                    size="large"
                    fullWidth
                    startIcon={isSending ? null : <SendIcon />} 
                    onClick={sendResultToTeacher}
                    disabled={isSending}
                    sx={{ 
                      borderRadius: '20px', 
                      py: 2, 
                      fontWeight: 800, 
                      bgcolor: '#43a047',
                      '&:hover': { bgcolor: '#2e7d32' }
                    }}
                  >
                    {isSending ? "Отправка..." : "Отправить учителю"}
                  </Button>
                ) : (
                  <Paper sx={{ bgcolor: '#e8f5e9', py: 2, borderRadius: '20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1 }}>
                    <CheckCircleIcon color="success" />
                    <Typography sx={{ color: '#2e7d32', fontWeight: 800 }}>Результат отправлен!</Typography>
                  </Paper>
                )}

                <Button 
                  variant="outlined" 
                  fullWidth
                  startIcon={<ReplayIcon />} 
                  onClick={generateQuiz} 
                  sx={{ borderRadius: '20px', py: 1.5, fontWeight: 700, borderWidth: 2 }}
                >
                  Попробовать снова
                </Button>
                <Button onClick={onBack} color="inherit" sx={{ fontWeight: 700, opacity: 0.6 }}>Вернуться в меню</Button>
              </Stack>
            </Paper>
          </Zoom>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh', ...shakeAnimation }}>
      {/* Header */}
      <Box sx={{ bgcolor: '#1a237e', color: 'white', pt: 4, pb: 8, borderRadius: '0 0 40px 40px', boxShadow: '0 10px 20px rgba(0,0,0,0.1)' }}>
        <Container maxWidth="md">
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
            <IconButton onClick={onBack} sx={{ color: 'white', bgcolor: 'rgba(255,255,255,0.1)' }}>
              <ArrowBackIcon />
            </IconButton>
            <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 1 }}>КОД ФЛАГА</Typography>
            <Badge badgeContent={score} color="warning" showZero>
               <EmojiEventsIcon />
            </Badge>
          </Stack>
          <Box sx={{ px: 2 }}>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
               <Typography variant="caption" sx={{ opacity: 0.8 }}>Прогресс: {currentStep + 1} / 15</Typography>
               <Typography variant="caption" sx={{ fontWeight: 700 }}>{Math.round(progress)}%</Typography>
            </Stack>
            <LinearProgress 
              variant="determinate" 
              value={progress} 
              sx={{ 
                height: 12, 
                borderRadius: 6, 
                bgcolor: 'rgba(255,255,255,0.2)',
                '& .MuiLinearProgress-bar': { bgcolor: '#fbc02d', borderRadius: 6 }
              }} 
            />
          </Box>
        </Container>
      </Box>

      {/* Quiz Body */}
      <Container maxWidth="sm" sx={{ mt: -5 }}>
        <Fade in={true} key={currentStep}>
          <Box>
            <Card sx={{ 
              borderRadius: '35px', 
              overflow: 'hidden', 
              mb: 4, 
              boxShadow: '0 15px 35px rgba(0,0,0,0.12)',
              border: '8px solid white'
            }}>
              <Box 
                component="img" 
                src={currentQ.image} 
                sx={{ 
                  width: '100%', 
                  height: '220px', 
                  objectFit: 'contain', 
                  bgcolor: '#ffffff', 
                  p: 3 
                }} 
              />
            </Card>

            <Typography variant="h5" align="center" sx={{ fontWeight: 900, mb: 4, color: '#1a237e' }}>
              Флаг какой это страны?
            </Typography>

            <Grid container spacing={2.5}>
              {currentQ.options.map((option, i) => {
                const isThisSelected = selectedAnswer === option;
                const isCorrect = option === currentQ.correctAnswer;
                
                let btnSx = {
                  py: 2.5,
                  borderRadius: '22px',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  textTransform: 'none',
                  transition: 'all 0.2s ease-in-out',
                  borderWidth: 3,
                  '&:hover': { borderWidth: 3 }
                };

                let color = "primary";
                let icon = null;

                if (selectedAnswer) {
                  if (isCorrect) {
                    color = "success";
                    icon = <CheckCircleIcon />;
                    btnSx.transform = isThisSelected ? 'scale(1.05)' : 'scale(1)';
                  } else if (isThisSelected) {
                    color = "error";
                    icon = <CancelIcon />;
                    btnSx.animation = 'shake 0.4s ease-in-out';
                  } else {
                    btnSx.opacity = 0.5;
                  }
                }

                return (
                  <Grid item xs={12} key={i}>
                    <Button
                      fullWidth 
                      variant={selectedAnswer ? "contained" : "outlined"}
                      color={color}
                      startIcon={icon}
                      onClick={() => handleAnswer(option)}
                      disabled={!!selectedAnswer}
                      sx={btnSx}
                    >
                      {option}
                    </Button>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default FlagQuiz;