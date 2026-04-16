import React, { useState, useMemo } from "react";
import { db, auth } from "../services/firebase"; 
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate } from "react-router-dom"; // Для плавной навигации
import { 
  Box, Typography, Button, Card, CardMedia, 
  CardContent, Grid, Paper, Fade, LinearProgress 
} from "@mui/material";

const quizData = [
  { q: "Какой язык имеет статус официального в России, Казахстане и Кыргызстане?", options: ["Русский", "Английский", "Китайский"], correct: 0, order: 1, imageUrl: "https://images.unsplash.com/photo-1547448415-e9f5b28e570d?q=80&w=600" },
  { q: "Какую страну мы выделили оранжевым цветом для языка Хинди?", options: ["Пакистан", "Индия", "Бангладеш"], correct: 1, order: 2, imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSLfjRFsFO5dxKlLdJCcAc8BeGzD3WQ0XDZQ&s" },
  { q: "Какой язык доминирует в Южной Америке, за исключением Бразилии?", options: ["Португальский", "Испанский", "Французский"], correct: 1, order: 3, imageUrl: "https://preview.redd.it/countries-where-portuguese-is-the-official-language-v0-3gk9cz6d1r4f1.png?width=640&crop=smart&auto=webp&s=0bb87ad14750a79d668d3fb23615e80e825e171b" },
  { q: "Какой цвет соответствует английскому языку в нашем проекте?", options: ["Красный", "Зеленый", "Индиго (Темно-синий)"], correct: 2, order: 4, imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=600" },
  { q: "Какой язык закрашивает Францию и большую часть Африки?", options: ["Немецкий", "Французский", "Арабский"], correct: 1, order: 5, imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600" },
  { q: "В какой стране используется Португальский язык (pt)?", options: ["Аргентина", "Мексика", "Бразилия"], correct: 2, order: 6, imageUrl: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=600" },
  { q: "Какой язык на нашей карте отмечен зеленым цветом (Ближний Восток)?", options: ["Арабский", "Хинди", "Русский"], correct: 0, order: 7, imageUrl: "https://media.kpfu.ru/sites/default/files/2018-12/lugatarab.jpg" },
  { q: "Сколько носителей английского указано в нашем атласе?", options: ["258 млн", "1.5 млрд", "548 млн"], correct: 1, order: 8, imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600" },
  { q: "Какой язык мы добавили для Германии и Австрии (DEU, AUT)?", options: ["Французский", "Английский", "Немецкий"], correct: 2, order: 9, imageUrl: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=600" },
  { q: "Каким цветом в атласе закрашен Китай (CHN)?", options: ["Синий", "Красный", "Желтый"], correct: 1, order: 10, imageUrl: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=600" },
  { q: "Какой код ISO_A3 соответствует Кыргызстану в нашем коде?", options: ["KAZ", "KGZ", "KRG"], correct: 1, order: 11, imageUrl: "https://data.kaktus.media/image/big/2019-01-29_18-02-25_341921.jpg" },
  { q: "К какой языковой группе в нашем коде относится Канада (CAN)?", options: ["Только English", "English и Français", "Только Français"], correct: 1, order: 12, imageUrl: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=600" },
  { q: "Какой язык в атласе имеет код 'es'?", options: ["English", "Español", "Eesti"], correct: 1, order: 13, imageUrl: "https://www.iclass-study.ru/images/espanol01.jpg" },
  { q: "Что происходит со страной на карте при наведении курсора?", options: ["Она исчезает", "Она подсвечивается ярким цветом", "Меняется язык"], correct: 1, order: 14, imageUrl: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=600" },
  { q: "Что означает серый цвет страны на нашей карте?", options: ["Язык не добавлен в базу", "Там нет жителей", "Это океан"], correct: 0, order: 15, imageUrl: "https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?q=80&w=600" }
];

function QuizPage() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const q = useMemo(() => quizData[current], [current]);
  const progress = ((current + 1) / quizData.length) * 100;

  // Логика автоматического выставления оценки
  const calculateGrade = (points) => {
    const percent = (points / quizData.length) * 100;
    if (percent >= 85) return 5;
    if (percent >= 70) return 4;
    if (percent >= 50) return 3;
    return 2;
  };

  const saveResult = async (finalScore) => {
    setIsSending(true);
    try {
      await addDoc(collection(db, "testResults"), {
        studentEmail: auth.currentUser?.email || "student@geochild.com",
        testName: "Тест: Лингвистическая география",
        score: finalScore,
        total: quizData.length,
        ageGroup: "12-15",
        timestamp: serverTimestamp(), 
        grade: calculateGrade(finalScore) // Автоматическая оценка для журнала
      });
    } catch (e) {
      console.error("Ошибка сохранения:", e);
    } finally {
      setIsSending(false);
    }
  };

  const handleAnswer = (index) => {
    const nextScore = index === q.correct ? score + 1 : score;
    if (index === q.correct) setScore(nextScore);
    
    if (current + 1 < quizData.length) {
      setCurrent(c => c + 1);
    } else {
      setFinished(true);
      saveResult(nextScore);
    }
  };

  if (finished) return (
    <Fade in>
      <Paper elevation={6} sx={{ p: 5, textAlign: 'center', borderRadius: '40px', mt: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 900, mb: 2 }}>Тест завершен! 🌍</Typography>
        <Typography variant="h5" sx={{ color: '#1a237e', mb: 1 }}>
          Твой результат: {score} из {quizData.length}
        </Typography>
        <Typography variant="h6" sx={{ mb: 3, color: '#2e7d32', fontWeight: 700 }}>
          Оценка: {calculateGrade(score)}
        </Typography>
        <Typography variant="body2" sx={{ mb: 4, color: 'gray' }}>
          {isSending ? "Сохранение результата в журнале..." : "Ваш результат успешно отправлен учителю!"}
        </Typography>
        <Button 
          variant="contained" 
          onClick={() => navigate('/student')} 
          sx={{ borderRadius: '15px', px: 4, bgcolor: '#1a237e', py: 1.5 }}
        >
          Вернуться в кабинет
        </Button>
      </Paper>
    </Fade>
  );

  return (
    <Box sx={{ maxWidth: 700, mx: 'auto', mt: 2, pb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" color="text.secondary" gutterBottom sx={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
          <span>Вопрос {current + 1} из {quizData.length}</span>
          <span>{Math.round(progress)}%</span>
        </Typography>
        <LinearProgress variant="determinate" value={progress} sx={{ height: 12, borderRadius: 6, bgcolor: '#e0e0e0', '& .MuiLinearProgress-bar': { bgcolor: '#1a237e' } }} />
      </Box>

      <Fade in timeout={500}>
        <Card sx={{ borderRadius: '30px', boxShadow: '0 12px 40px rgba(0,0,0,0.12)', overflow: 'hidden' }}>
          {q.imageUrl && (
            <CardMedia component="img" height="320" image={q.imageUrl} sx={{ objectFit: 'cover' }} />
          )}
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ mb: 4, fontWeight: 800, color: '#1a237e', lineHeight: 1.4 }}>
              {q.q}
            </Typography>
            <Grid container spacing={2}>
              {q.options.map((option, index) => (
                <Grid item xs={12} key={index}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    onClick={() => handleAnswer(index)}
                    sx={{ 
                      borderRadius: '16px', py: 2, 
                      justifyContent: 'flex-start', px: 3,
                      textTransform: 'none', fontSize: '1.1rem',
                      borderWidth: '2px', borderColor: '#e0e0e0',
                      color: '#333',
                      transition: '0.2s',
                      '&:hover': { borderWidth: '2px', bgcolor: '#f0f4ff', borderColor: '#1a237e' }
                    }}
                  >
                    <Box sx={{ 
                      width: 30, height: 30, borderRadius: '50%', 
                      bgcolor: '#f5f5f5', display: 'flex', 
                      alignItems: 'center', justifyContent: 'center', 
                      mr: 2, fontSize: '0.9rem', fontWeight: 700
                    }}>
                      {String.fromCharCode(65 + index)}
                    </Box>
                    {option}
                  </Button>
                </Grid>
              ))}
            </Grid>
          </CardContent>
        </Card>
      </Fade>
    </Box>
  );
}

export default QuizPage;