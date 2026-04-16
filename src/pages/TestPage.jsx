import React, { useState, useEffect } from 'react';
import { 
  Box, Container, Typography, Paper, Tabs, Tab, 
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, 
  Chip, Avatar, Stack 
} from "@mui/material";
import { db } from "../services/firebase"; 
import { collection, query, orderBy, onSnapshot, getDocs } from "firebase/firestore";
import PeopleIcon from '@mui/icons-material/People';
import QuizIcon from '@mui/icons-material/Quiz';

const TeacherPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [quizResults, setQuizResults] = useState([]);
  const [lessons, setLessons] = useState([]); // Для общего журнала

  useEffect(() => {
    // 1. Подгружаем результаты квизов (новое)
    const q = query(collection(db, "quiz_results"), orderBy("timestamp", "desc"));
    const unsubQuiz = onSnapshot(q, (snapshot) => {
      setQuizResults(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    // 2. Подгружаем все уроки из Firebase (старый функционал)
    const fetchLessons = async () => {
      const querySnapshot = await getDocs(collection(db, "lessons"));
      setLessons(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchLessons();

    return () => unsubQuiz();
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  // Фильтрация уроков по категориям (как в старой версии)
  const renderLessonsTable = (ageGroup) => {
    const filtered = lessons.filter(l => l.ageGroup === ageGroup);
    return (
      <TableBody>
        {filtered.map((lesson) => (
          <TableRow key={lesson.id} hover>
            <TableCell sx={{ fontWeight: 600 }}>{lesson.title}</TableCell>
            <TableCell>{lesson.topic || "Общая тема"}</TableCell>
            <TableCell align="right">
              <Chip label="Активен" color="success" size="small" variant="outlined" />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    );
  };

  return (
    <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        <Typography variant="h4" sx={{ fontWeight: 900, mb: 4, color: '#1a237e', display: 'flex', alignItems: 'center', gap: 2 }}>
          <PeopleIcon fontSize="large" /> Журнал Академии
        </Typography>

        <Paper sx={{ borderRadius: '20px', mb: 4, overflow: 'hidden' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            centered 
            indicatorColor="primary"
            textColor="primary"
            sx={{ bgcolor: '#fff', borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="Младшие (5-7)" sx={{ fontWeight: 700 }} />
            <Tab label="Средние (8-11)" sx={{ fontWeight: 700 }} />
            <Tab label="Старшие (12-15)" sx={{ fontWeight: 700 }} />
            <Tab 
              icon={<QuizIcon />} 
              iconPosition="start" 
              label="Результаты Квизов" 
              sx={{ fontWeight: 700, color: '#d32f2f' }} 
            />
          </Tabs>

          <TableContainer sx={{ maxHeight: 600 }}>
            <Table stickyHeader>
              {tabValue < 3 ? (
                // ТАБЛИЦА УРОКОВ (Старый функционал)
                <>
                  <TableHead>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 800 }}>Название урока</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Тема</TableCell>
                      <TableCell sx={{ fontWeight: 800 }} align="right">Статус</TableCell>
                    </TableRow>
                  </TableHead>
                  {tabValue === 0 && renderLessonsTable("5-7")}
                  {tabValue === 1 && renderLessonsTable("8-11")}
                  {tabValue === 2 && renderLessonsTable("12-15")}
                </>
              ) : (
                // ТАБЛИЦА РЕЗУЛЬТАТОВ КВИЗОВ (Новый функционал)
                <>
                  <TableHead>
                    <TableRow sx={{ bgcolor: '#fff5f5' }}>
                      <TableCell sx={{ fontWeight: 800 }}>Ученик</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Квиз</TableCell>
                      <TableCell sx={{ fontWeight: 800 }} align="center">Баллы</TableCell>
                      <TableCell sx={{ fontWeight: 800 }}>Дата</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {quizResults.map((res) => (
                      <TableRow key={res.id} hover>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar sx={{ width: 24, height: 24, fontSize: '0.7rem', bgcolor: '#1a237e' }}>
                              {res.studentName?.charAt(0)}
                            </Avatar>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{res.studentName}</Typography>
                          </Stack>
                        </TableCell>
                        <TableCell variant="body2">{res.quizName}</TableCell>
                        <TableCell align="center">
                          <Chip 
                            label={`${res.score} / 15`} 
                            color={res.score > 10 ? "success" : "warning"} 
                            size="small" 
                            sx={{ fontWeight: 800 }}
                          />
                        </TableCell>
                        <TableCell sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>
                          {res.timestamp?.toDate().toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </>
              )}
            </Table>
          </TableContainer>
        </Paper>
      </Container>
    </Box>
  );
};

export default TeacherPage;