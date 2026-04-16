import React, { useState, useEffect } from 'react';
import { db, auth } from "../../services/firebase"; // Импортируем auth для определения ученика
import { 
  // eslint-disable-next-line no-unused-vars
  collection, getDocs, doc, setDoc, addDoc, serverTimestamp 
} from "firebase/firestore"; 
import { 
  Box, Typography, Button, Paper, Radio, RadioGroup, 
  FormControlLabel, FormControl, CircularProgress 
} from "@mui/material";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const EconomicQuiz = ({ onBack }) => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState('');

  // 1. Загрузка вопросов из Firebase
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "quizzes"));
        const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setQuestions(docs.sort((a, b) => a.id - b.id));
      } catch (error) {
        console.error("Ошибка загрузки:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuestions();
  }, []);

  // 2. Функция отправки результата Учителю
  const saveResultToTeacher = async (finalScore) => {
    try {
      const user = auth.currentUser;
      
      // Создаем запись в коллекции "testResults", которую читает файл TeacherPage
      await addDoc(collection(db, "testResults"), {
        studentEmail: user?.email || "Гость", // Учитель ищет это поле
        studentUid: user?.uid || "guest",
        testName: "Экономическая география", // Название теста в таблице
        score: finalScore,                 // Количество верных ответов
        total: questions.length,            // Общее количество вопросов
        ageGroup: "12-15",                  // КЛЮЧЕВОЕ ПОЛЕ: для попадания в нужную вкладку
        timestamp: serverTimestamp(),       // Время сдачи для сортировки
        grade: null                         // Поле для оценки учителя (изначально пусто)
      });
      
      console.log("Результат успешно отправлен в журнал учителя!");
    } catch (error) {
      console.error("Ошибка при сохранении результата:", error);
    }
  };

  const handleNextQuestion = async () => {
    let currentScore = score;
    
    // Проверяем ответ по полю 'correct'
    if (selectedAnswer === questions[currentQuestion].correct) {
      currentScore = score + 1;
      setScore(currentScore);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
    } else {
      // ТЕСТ ЗАВЕРШЕН
      await saveResultToTeacher(currentScore);
      setShowScore(true);
    }
  };

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}><CircularProgress /></Box>;

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 2 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={onBack} sx={{ mb: 2 }}>Назад к атласу</Button>

      {showScore ? (
        <Paper sx={{ p: 4, textAlign: 'center', borderRadius: '20px', boxShadow: 3 }}>
          <Typography variant="h4" sx={{ mb: 2, fontWeight: 800, color: '#1a237e' }}>Тест завершен!</Typography>
          <Typography variant="h5" sx={{ mb: 3 }}>Твой результат: {score} из {questions.length}</Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Твои баллы отправлены в журнал преподавателя для проверки.
          </Typography>
          <Button variant="contained" onClick={onBack} sx={{ borderRadius: '10px', px: 4 }}>
            Вернуться в меню
          </Button>
        </Paper>
      ) : (
        <Paper sx={{ p: 4, borderRadius: '25px', boxShadow: 3 }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 'bold' }}>
            Вопрос {currentQuestion + 1} из {questions.length}
          </Typography>
          
          <Typography variant="h5" sx={{ my: 3, fontWeight: 700 }}>
            {questions[currentQuestion].question}
          </Typography>

          {questions[currentQuestion].imageUrl && (
            <Box sx={{ mb: 3, borderRadius: '15px', overflow: 'hidden', border: '1px solid #eee' }}>
              <img src={questions[currentQuestion].imageUrl} alt="quiz" style={{ width: '100%', height: 'auto' }} />
            </Box>
          )}

          <FormControl component="fieldset" sx={{ width: '100%' }}>
            <RadioGroup value={selectedAnswer} onChange={(e) => setSelectedAnswer(e.target.value)}>
              {questions[currentQuestion].options?.map((option, index) => (
                <Paper 
                  key={index} 
                  variant="outlined" 
                  sx={{ 
                    mb: 1.5, px: 2, borderRadius: '12px', 
                    bgcolor: selectedAnswer === option ? '#f0f7ff' : 'transparent',
                    borderColor: selectedAnswer === option ? '#1976d2' : '#eee',
                    transition: '0.2s'
                  }}
                >
                  <FormControlLabel value={option} control={<Radio />} label={option} sx={{ width: '100%', m: 0, py: 1 }} />
                </Paper>
              ))}
            </RadioGroup>
          </FormControl>

          <Button 
            fullWidth 
            variant="contained" 
            disabled={!selectedAnswer} 
            onClick={handleNextQuestion} 
            sx={{ mt: 4, height: 50, borderRadius: '12px', fontWeight: 'bold' }}
          >
            {currentQuestion === questions.length - 1 ? "Завершить и отправить" : "Далее"}
          </Button>
        </Paper>
      )}
    </Box>
  );
};

export default EconomicQuiz;