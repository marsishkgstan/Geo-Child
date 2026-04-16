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

// Firebase импорты (убедись, что путь к firebase.js верный)
import { db, auth } from "../../services/firebase"; 
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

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
    explanation: "В таких республиках основная исполнительная власть у главы правительства."
  },
  {
    question: "Как называется устройство страны, где регионы полностью подчиняются центру?",
    options: ["Федерация", "Унитарное государство", "Конфедерация", "Монархия"],
    correct: 1,
    explanation: "В унитарных странах управление идет из одного центра (столицы)."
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
    explanation: "Пример президентской республики — США."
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
    explanation: "Германия состоит из земель, обладающих автономией."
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
    explanation: "Это классический признак федеративного устройства."
  },
  {
    question: "Какая форма правления исключает передачу власти по наследству?",
    options: ["Монархия", "Республика", "Эмират", "Султанат"],
    correct: 1,
    explanation: "В республике лидеры выбираются, а не рождаются с правом на трон."
  }
];

const PoliticalQuiz = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  // Функция сохранения результата в Firebase
  const saveToJournal = async (finalScore) => {
    try {
      await addDoc(collection(db, "testResults"), {
        studentEmail: auth.currentUser?.email || "Анонимный ученик",
        testName: "Политическое устройство мира",
        score: finalScore,
        total: questions.length,
        ageGroup: "12-15",
        timestamp: serverTimestamp(),
        grade: null // Ждет оценки учителя
      });
      console.log("Результат отправлен в журнал учителя!");
    } catch (error) {
      console.error("Ошибка сохранения:", error);
    }
  };

  const handleNext = () => {
    const isCorrect = selectedOption === questions[currentStep].correct;
    const newScore = isCorrect ? score + 1 : score;
    
    if (isCorrect) setScore(newScore);
    
    if (currentStep + 1 < questions.length) {
      setCurrentStep(currentStep + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
      saveToJournal(newScore); // Сохраняем в БД при завершении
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
              <LinearProgress variant="determinate" value={(score/questions.length)*100} sx={{ height: 25, borderRadius: 12 }} />
            </Box>
            <Button variant="contained" onClick={onBack} sx={{ borderRadius: '20px', px: 8, py: 2, fontWeight: 900 }}>
              Вернуться в Хаб
            </Button>
          </Paper>
        </Box>
      </Fade>
    );
  }

  return (
    <Box sx={{ p: { xs: 2, md: 5 }, bgcolor: '#f8f9fa', minHeight: '100vh' }}>
      <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{ mb: 4, fontWeight: 800 }}>Назад</Button>
      <Grid container spacing={4}>
        <Grid item xs={12} lg={7}>
          <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: '35px', boxShadow: '0 15px 45px rgba(0,0,0,0.05)' }}>
            <Typography variant="overline" sx={{ fontWeight: 900, color: 'primary.main', fontSize: '1rem' }}>
              Вопрос {currentStep + 1} из {questions.length}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 900, mt: 2, mb: 5, color: '#1a237e' }}>
              {questions[currentStep].question}
            </Typography>
            <RadioGroup value={selectedOption} onChange={(e) => { setSelectedOption(parseInt(e.target.value)); setIsAnswered(true); }}>
              <Stack spacing={2.5}>
                {questions[currentStep].options.map((option, index) => (
                  <Paper key={index} elevation={0} sx={{ p: 1, borderRadius: '20px', border: '2px solid', borderColor: selectedOption === index ? '#3f51b5' : '#f0f2f5', bgcolor: selectedOption === index ? '#f0f4ff' : 'white' }}>
                    <FormControlLabel value={index} control={<Radio />} label={<Typography sx={{ fontWeight: 700, fontSize: '1.1rem', py: 1 }}>{option}</Typography>} sx={{ width: '100%', m: 0, px: 2 }} />
                  </Paper>
                ))}
              </Stack>
            </RadioGroup>
            <Button fullWidth variant="contained" disabled={selectedOption === null} onClick={handleNext} sx={{ mt: 6, py: 2.5, borderRadius: '22px', fontWeight: 950, fontSize: '1.2rem' }}>
              {currentStep + 1 === questions.length ? "Завершить" : "Далее"}
            </Button>
          </Paper>
        </Grid>
        <Grid item xs={12} lg={5}>
          <Stack spacing={4}>
            <Paper sx={{ p: 4, borderRadius: '30px', bgcolor: '#1a237e', color: 'white' }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 56, height: 56 }}><EmojiEventsIcon /></Avatar>
                <Typography variant="h6" sx={{ fontWeight: 900 }}>Цель — {questions.length}/{questions.length}!</Typography>
              </Stack>
            </Paper>
            {isAnswered && (
              <Fade in={true}>
                <Alert severity={selectedOption === questions[currentStep].correct ? "success" : "error"} sx={{ borderRadius: '30px', p: 4 }}>
                  <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>{selectedOption === questions[currentStep].correct ? "Верно!" : "Ошибка!"}</Typography>
                  <Divider sx={{ my: 1.5, opacity: 0.2 }} />
                  <Typography variant="body1">{questions[currentStep].explanation}</Typography>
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