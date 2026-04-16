import React, { useState } from 'react';
import { 
  Box, Typography, Button, Paper, Stack, 
  LinearProgress, Radio, RadioGroup, FormControlLabel, 
  Fade, Alert, Grid, Avatar, Divider
} from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

// Пул из 15 вопросов, синхронизированных с теорией
const questions = [
  {
    question: "Какая форма правления в Великобритании, где власть монарха ограничена законом?",
    options: ["Абсолютная монархия", "Конституционная монархия", "Парламентская республика", "Теократия"],
    correct: 1,
    explanation: "В Британии монарх — символ, а страной управляет парламент через законы."
  },
  {
    question: "Какое государство является самой большой федерацией в мире?",
    options: ["Китай", "США", "Россия", "Канада"],
    correct: 2,
    explanation: "Россия — крупнейшая федерация, состоящая из множества разных субъектов."
  },
  {
    question: "Кто является главой правительства в парламентской республике (например, в Германии)?",
    options: ["Король", "Президент", "Канцлер / Премьер-министр", "Спикер"],
    correct: 2,
    explanation: "В таких республиках основная исполнительная власть у главы правительства, а не у президента."
  },
  {
    question: "Как называется устройство страны, где регионы полностью подчиняются центру?",
    options: ["Федерация", "Унитарное государство", "Конфедерация", "Монархия"],
    correct: 1,
    explanation: "В унитарных странах (Франция, Казахстан) управление идет из одного центра."
  },
  {
    question: "Ватикан — это пример какой формы правления?",
    options: ["Демократия", "Теократическая монархия", "Федеративная республика", "Абсолютная монархия"],
    correct: 1,
    explanation: "В Ватикане власть принадлежит главе церкви — Папе Римскому."
  },
  {
    question: "В какой республике Президент обладает широкими полномочиями и возглавляет правительство?",
    options: ["Парламентская", "Президентская", "Конституционная", "Унитарная"],
    correct: 1,
    explanation: "Типичный пример президентской республики — США."
  },
  {
    question: "Что из этого является признаком республики?",
    options: ["Власть по наследству", "Выборность власти на срок", "Пожизненное правление", "Отсутствие законов"],
    correct: 1,
    explanation: "Главное в республике — это выборы руководителей на определенный период."
  },
  {
    question: "Может ли монархия быть федерацией?",
    options: ["Да (например, ОАЭ)", "Нет, никогда", "Только в Европе", "Только если это остров"],
    correct: 0,
    explanation: "ОАЭ — это союз (федерация) нескольких монархий (эмиратов)."
  },
  {
    question: "В какой стране монарх обладает абсолютной, никем не ограниченной властью?",
    options: ["Япония", "Саудовская Аравия", "Великобритания", "Испания"],
    correct: 1,
    explanation: "В Саудовской Аравии установлена абсолютная монархия."
  },
  {
    question: "Как расшифровывается форма устройства Германии?",
    options: ["Унитарная республика", "Федеративная республика", "Абсолютная монархия", "Союз штатов"],
    correct: 1,
    explanation: "Германия состоит из земель, обладающих автономией, что делает её федерацией."
  },
  {
    question: "Основной закон страны, которому подчиняются все остальные правила — это...",
    options: ["Указ", "Конституция", "Декларация", "Газета"],
    correct: 1,
    explanation: "Конституция — это главный фундамент правовой системы страны."
  },
  {
    question: "Япония — это...",
    options: ["Абсолютная монархия", "Унитарная конституционная монархия", "Федеративная республика", "Теократия"],
    correct: 1,
    explanation: "В Японии есть Император (символ) и единая система управления из центра."
  },
  {
    question: "Слово 'Республика' в переводе с латыни означает:",
    options: ["Власть одного", "Общее дело", "Сила закона", "Воля народа"],
    correct: 1,
    explanation: "Res Publica буквально означает 'общественное дело'."
  },
  {
    question: "В США штаты имеют свои законы, но подчиняются общей конституции. Это:",
    options: ["Унитарное устройство", "Федерация", "Монархия", "Империя"],
    correct: 1,
    explanation: "Наличие собственных законов у регионов при общем центре — признак федерации."
  },
  {
    question: "Какая форма правления исключает передачу власти по наследству?",
    options: ["Монархия", "Республика", "Эмират", "Султанат"],
    correct: 1,
    explanation: "В республике лидеры только выбираются, наследственности нет."
  }
];

const PoliticalQuiz = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleNext = () => {
    const isCorrect = selectedOption === questions[currentStep].correct;
    if (isCorrect) setScore(score + 1);
    
    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const getRank = (finalScore) => {
    const percent = (finalScore / questions.length) * 100;
    if (percent >= 90) return { title: "Мировой Лидер", icon: "🌍", color: "#4caf50" };
    if (percent >= 60) return { title: "Министр", icon: "📜", color: "#2196f3" };
    return { title: "Стажер", icon: "📚", color: "#ff9800" };
  };

  if (showResult) {
    const rank = getRank(score);
    return (
      <Fade in={true}>
        <Box sx={{ textAlign: 'center', p: { xs: 2, md: 5 } }}>
          <Paper elevation={0} sx={{ p: 6, borderRadius: '40px', bgcolor: 'white', boxShadow: '0 20px 60px rgba(0,0,0,0.05)' }}>
            <Typography variant="h1" sx={{ fontSize: '80px', mb: 2 }}>{rank.icon}</Typography>
            <Typography variant="h3" sx={{ fontWeight: 950, mb: 1, color: '#1a237e' }}>{rank.title}</Typography>
            <Typography variant="h5" sx={{ color: 'text.secondary', mb: 4 }}>
              Твой результат: {score} из {questions.length} баллов
            </Typography>
            
            <Box sx={{ width: '100%', maxWidth: '600px', mx: 'auto', mb: 6 }}>
              <LinearProgress 
                variant="determinate" 
                value={(score / questions.length) * 100} 
                sx={{ height: 25, borderRadius: 12, bgcolor: '#f0f2f5', '& .MuiLinearProgress-bar': { bgcolor: rank.color } }} 
              />
            </Box>

            <Button variant="contained" size="large" onClick={onBack} sx={{ borderRadius: '20px', px: 8, py: 2.5, fontWeight: 900, fontSize: '1.2rem', background: 'linear-gradient(45deg, #1a237e, #3f51b5)' }}>
              Вернуться в Хаб
            </Button>
          </Paper>
        </Box>
      </Fade>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{ mb: 4, fontWeight: 800, color: '#1a237e' }}>
        Назад в Хаб
      </Button>

      <Grid container spacing={4}>
        <Grid item xs={12} lg={7}>
          <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: '35px', boxShadow: '0 15px 45px rgba(0,0,0,0.05)', minHeight: '500px' }}>
            <Typography variant="overline" sx={{ fontWeight: 900, color: 'primary.main', fontSize: '1rem' }}>
              Вопрос {currentStep + 1} из {questions.length}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 900, mt: 2, mb: 5, color: '#1a237e', lineHeight: 1.3 }}>
              {questions[currentStep].question}
            </Typography>

            <RadioGroup value={selectedOption} onChange={(e) => {
              setSelectedOption(parseInt(e.target.value));
              setIsAnswered(true);
            }}>
              <Stack spacing={2.5}>
                {questions[currentStep].options.map((option, index) => (
                  <Paper 
                    key={index}
                    elevation={0}
                    sx={{ 
                      p: 1, borderRadius: '20px', border: '2px solid',
                      borderColor: selectedOption === index ? '#3f51b5' : '#f0f2f5',
                      bgcolor: selectedOption === index ? '#f0f4ff' : 'white',
                      transition: '0.2s',
                      '&:hover': { borderColor: '#3f51b580' }
                    }}
                  >
                    <FormControlLabel 
                      value={index} 
                      control={<Radio />} 
                      label={<Typography sx={{ fontWeight: 700, fontSize: '1.1rem', py: 1 }}>{option}</Typography>} 
                      sx={{ width: '100%', m: 0, px: 2 }}
                    />
                  </Paper>
                ))}
              </Stack>
            </RadioGroup>

            <Button 
              fullWidth 
              variant="contained" 
              disabled={selectedOption === null}
              onClick={handleNext}
              sx={{ mt: 6, py: 2.5, borderRadius: '22px', fontWeight: 950, fontSize: '1.2rem', boxShadow: '0 10px 20px rgba(63,81,181,0.2)' }}
            >
              {currentStep + 1 === questions.length ? "Посмотреть итог" : "Далее"}
            </Button>
          </Paper>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Stack spacing={4}>
            <Paper sx={{ p: 4, borderRadius: '30px', bgcolor: '#1a237e', color: 'white', boxShadow: '0 10px 30px rgba(26,35,126,0.3)' }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}><EmojiEventsIcon sx={{ fontSize: 32 }} /></Avatar>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 900 }}>Твоя цель — {questions.length}/{questions.length}!</Typography>
                  <Typography variant="body2" sx={{ opacity: 0.8 }}>Стань экспертом в политике мира</Typography>
                </Box>
              </Stack>
            </Paper>

            {isAnswered && (
              <Fade in={true}>
                <Alert 
                  severity={selectedOption === questions[currentStep].correct ? "success" : "error"}
                  sx={{ borderRadius: '30px', p: 4, border: '1px solid', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                  icon={selectedOption === questions[currentStep].correct ? <CheckCircleIcon sx={{ fontSize: 40 }} /> : <CancelIcon sx={{ fontSize: 40 }} />}
                >
                  <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>
                    {selectedOption === questions[currentStep].correct ? "Великолепно!" : "Нужно подучить!"}
                  </Typography>
                  <Divider sx={{ my: 1.5, opacity: 0.2 }} />
                  <Typography variant="body1" sx={{ fontSize: '1.1rem', lineHeight: 1.5 }}>
                    {questions[currentStep].explanation}
                  </Typography>
                </Alert>
              </Fade>
            )}
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PoliticalQuiz;