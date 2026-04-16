import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { Typography, Box, CardMedia, Button, CircularProgress } from "@mui/material";

function LessonPage() {
  const { id } = useParams();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);

  // Загрузка данных урока
  useEffect(() => {
    const fetchLesson = async () => {
      try {
        setLoading(true);
        const docRef = doc(db, "lessons", id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setLesson(docSnap.data());
        } else {
          console.error("Урок не найден");
        }
      } catch (error) {
        console.error("Ошибка при загрузке урока:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchLesson();
  }, [id]);

  // Функция сохранения результата (теперь она "живая" и оптимизированная)
  const saveResult = useCallback(async (score, total) => {
    try {
      const user = auth.currentUser;
      
      if (!user) {
        alert("Пожалуйста, войдите в систему, чтобы сохранить результат");
        return;
      }

      await addDoc(collection(db, "testResults"), {
        studentEmail: user.email,
        score: score,
        total: total,
        lessonId: id,
        createdAt: serverTimestamp(), // Используем серверное время Firebase
      });

      alert("Результат успешно сохранен!");
    } catch (error) {
      console.error("Ошибка при сохранении:", error);
      alert("Не удалось сохранить результат");
    }
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!lesson) {
    return <Typography variant="h6" sx={{ mt: 5, textAlign: 'center' }}>Урок не найден</Typography>;
  }

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", p: 3 }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
        {lesson.title}
      </Typography>

      {lesson.imageUrl && (
        <CardMedia
          component="img"
          image={lesson.imageUrl}
          alt={lesson.title}
          sx={{
            width: "100%",
            maxHeight: 400,
            objectFit: "cover",
            borderRadius: 2,
            mb: 3,
          }}
        />
      )}

      <Typography variant="body1" sx={{ whiteSpace: "pre-line", mb: 4 }}>
        {lesson.content}
      </Typography>

      {/* Пример кнопки для вызова функции (можешь заменить на свою логику теста) */}
      <Box sx={{ mt: 5, pt: 3, borderTop: "1px solid #eee", textAlign: "center" }}>
        <Typography variant="h6" gutterBottom>
          Завершили чтение?
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          onClick={() => saveResult(100, 100)}
        >
          Отметить как пройденный
        </Button>
      </Box>
    </Box>
  );
}

export default LessonPage;