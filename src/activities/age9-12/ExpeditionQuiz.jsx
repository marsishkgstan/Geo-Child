import React, { useState } from 'react';
import { Box, Typography, Button, Paper, Stack, LinearProgress, Fade } from '@mui/material';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

const quizQuestions = [
  {
    question: "Кто из мореплавателей первым совершил кругосветное путешествие?",
    options: ["Христофор Колумб", "Фернан Магеллан", "Васко да Гама", "Джеймс Кук"],
    correct: "Фернан Магеллан",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKnXhq2QPJR46p0C6ajVnh3wAxIHFVPyaNZw&s" // Вставь сюда ссылку на фото Магеллана
  },
  {
    question: "Как назывался флагманский корабль экспедиции Христофора Колумба?",
    options: ["Восток", "Санта-Мария", "Виктория", "Надежда"],
    correct: "Санта-Мария",
    image: "https://otdatshvartovy.ru/wp-content/uploads/2012/11/santa-maria_kolumb_3.jpg"
  },
  {
    question: "Какую страну посетил Афанасий Никитин, описав это в книге «Хожение за три моря»?",
    options: ["Китай", "Египет", "Индию", "Японию"],
    correct: "Индию",
    image: "https://upload.wikimedia.org/wikipedia/ru/thumb/7/7f/%D0%9F%D0%BB%D0%B0%D0%BA%D0%B0%D1%82_%D0%BA_%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D1%83_%C2%AB%D0%A5%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5_%D0%B7%D0%B0_%D1%82%D1%80%D0%B8_%D0%BC%D0%BE%D1%80%D1%8F%C2%BB.jpg/330px-%D0%9F%D0%BB%D0%B0%D0%BA%D0%B0%D1%82_%D0%BA_%D1%84%D0%B8%D0%BB%D1%8C%D0%BC%D1%83_%C2%AB%D0%A5%D0%BE%D0%B6%D0%B4%D0%B5%D0%BD%D0%B8%D0%B5_%D0%B7%D0%B0_%D1%82%D1%80%D0%B8_%D0%BC%D0%BE%D1%80%D1%8F%C2%BB.jpg"
  },
  {
    question: "Кто из этих капитанов открыл шестой материк — Антарктиду?",
    options: ["Джеймс Кук", "Фернан Магеллан", "Беллинсгаузен и Лазарев", "Васко да Гама"],
    correct: "Беллинсгаузен и Лазарев",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkk7pVqH_CUu0u24547lgBrzqy0aGqfNrSbg&s"
  },
  {
    question: "Какой океан Фернан Магеллан назвал «Тихим»?",
    options: ["Атлантический", "Индийский", "Тихий", "Северный Ледовитый"],
    correct: "Тихий",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZ-v2ltbVO9ydHFAXTtHOMa-1rU_AmXuecxQ&s"
  },
  {
    question: "Кто первым нашел морской путь из Европы в Индию вокруг Африки?",
    options: ["Васко да Гама", "Христофор Колумб", "Афанасий Никитин", "Джеймс Кук"],
    correct: "Васко да Гама",
    image: "https://avatars.mds.yandex.net/get-vertis-journal/4080458/put.png_1738662383468/orig"
  },
  {
    question: "Какое из этих открытий принадлежит английскому капитану Джеймсу Куку?",
    options: ["Открытие Америки", "Открытие восточного побережья Австралии", "Первое кругосветное плавание", "Путь в Сибирь"],
    correct: "Открытие восточного побережья Австралии",
    image: "https://www.e-derslik.edu.az/books/590/assets/img/page134/1.jpg"
  },
  {
    question: "В каком году экспедиция Колумба достигла берегов Нового Света?",
    options: ["1492 г.", "1820 г.", "1242 г.", "1519 г."],
    correct: "1492 г.",
    image: "https://www.e-derslik.edu.az/books/590/assets/img/page134/1.jpg"
  },
  {
    question: "Как назывались легкие и быстрые суда, на которых плавали первооткрыватели?",
    options: ["Бригантины", "Каравеллы", "Фрегаты", "Линкоры"],
    correct: "Каравеллы",
    image: "https://sitekid.ru/imgn/69/45.jpg"
  },
  {
    question: "Семен Дежнев знаменит тем, что первым прошел пролив между...",
    options: ["Европой и Африкой", "Азией и Америкой", "Индией и Китаем", "Англией и Францией"],
    correct: "Азией и Америкой",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3IorVXyP3Bs5otaMOvAi0NOW8i805LQEbcw&s"
  }
];

const ExpeditionQuiz = ({ onFinish }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (option) => {
    if (option === quizQuestions[currentStep].correct) {
      setScore(prev => prev + 1);
    }

    // Небольшая задержка перед переходом, чтобы юзер понял, что нажал
    setTimeout(() => {
      if (currentStep < quizQuestions.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setShowResults(true);
      }
    }, 300);
  };

  const getRank = () => {
    if (score === 10) return { title: "Адмирал флота 🏆", color: "#ffd700" };
    if (score >= 7) return { title: "Капитан корабля ⚓", color: "#c0c0c0" };
    return { title: "Смелый юнга ⛵", color: "#cd7f32" };
  };

  const progress = ((currentStep + (showResults ? 1 : 0)) / quizQuestions.length) * 100;

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', mt: 2, p: 2 }}>
      {/* Линия прогресса */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" sx={{ textAlign: 'right', fontWeight: 900, mb: 1, color: '#1a237e' }}>
          Вопрос {currentStep + 1} из {quizQuestions.length}
        </Typography>
        <LinearProgress 
          variant="determinate" 
          value={progress} 
          sx={{ height: 12, borderRadius: 6, bgcolor: '#e0e0e0', '& .MuiLinearProgress-bar': { bgcolor: '#1a237e' } }} 
        />
      </Box>

      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Paper elevation={4} sx={{ p: { xs: 2, md: 4 }, borderRadius: '40px', overflow: 'hidden' }}>
              
              {/* Блок для изображения */}
              <Box 
                component="img"
                src={quizQuestions[currentStep].image}
                alt="Иллюстрация к вопросу"
                sx={{ 
                  width: '100%', 
                  height: 250, 
                  objectFit: 'cover', 
                  borderRadius: '25px', 
                  mb: 3,
                  bgcolor: '#f0f0f0' // Заглушка, пока нет ссылки
                }}
              />

              <Typography variant="h5" sx={{ fontWeight: 900, mb: 4, color: '#1a237e', textAlign: 'center', lineHeight: 1.3 }}>
                {quizQuestions[currentStep].question}
              </Typography>

              <Grid container spacing={2}>
                {quizQuestions[currentStep].options.map((option) => (
                  <Grid item xs={12} sm={6} key={option}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => handleAnswer(option)}
                      sx={{ 
                        borderRadius: '20px', 
                        py: 2, 
                        fontWeight: 700, 
                        textTransform: 'none',
                        borderWidth: '2px',
                        '&:hover': { borderWidth: '2px', bgcolor: 'rgba(26, 35, 126, 0.05)' }
                      }}
                    >
                      {option}
                    </Button>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </motion.div>
        ) : (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <Paper 
              elevation={10} 
              sx={{ 
                p: 6, borderRadius: '50px', textAlign: 'center', 
                background: 'linear-gradient(135deg, #1a237e 0%, #3949ab 100%)', color: 'white' 
              }}
            >
              <Typography variant="h1" sx={{ mb: 2 }}>{score >= 7 ? '🎖️' : '🚢'}</Typography>
              <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>Результат: {score}/10</Typography>
              
              <Box sx={{ my: 4, p: 2, bgcolor: 'rgba(255,255,255,0.1)', borderRadius: '25px' }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: getRank().color }}>
                  Твое звание: {getRank().title}
                </Typography>
              </Box>

              <Button 
                variant="contained" 
                onClick={onFinish}
                sx={{ 
                  bgcolor: 'white', color: '#1a237e', fontWeight: 900, px: 6, py: 2, 
                  borderRadius: '20px', fontSize: '1.1rem', '&:hover': { bgcolor: '#f5f5f5' }
                }}
              >
                Вернуться в штаб
              </Button>
            </Paper>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

// Небольшой вспомогательный импорт Grid для кнопок, если его нет в MUI
import { Grid } from '@mui/material';

export default ExpeditionQuiz;