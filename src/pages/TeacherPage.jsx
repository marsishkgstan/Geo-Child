import React, { useEffect, useState } from "react"
// eslint-disable-next-line no-unused-vars
import { collection, getDocs, deleteDoc, doc, updateDoc, query, orderBy, onSnapshot } from "firebase/firestore"
import { db } from "../services/firebase"
import { 
  Container, Typography, Paper, Table, TableBody, TableCell, 
  TableContainer, TableHead, TableRow, IconButton, Box, Tabs, Tab,
  Select, MenuItem, FormControl, Tooltip, Fade,
  Button, Stack, Avatar,Chip
} from "@mui/material"
import DeleteIcon from "@mui/icons-material/Delete"
import SaveIcon from "@mui/icons-material/Save"
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import FlagIcon from '@mui/icons-material/Flag'; // Иконка для тестов по флагам


function TeacherPage() {
  const [results, setResults] = useState([])
  const [tabValue, setTabValue] = useState(0) 
  const [pendingGrades, setPendingGrades] = useState({})

  const ageGroups = ["6-9", "9-12", "12-15"]

  // Мы будем объединять результаты из двух коллекций: 
  // 1. "testResults" (твои стандартные тесты)
  // 2. "quiz_results" (результаты квиза по флагам)
  const fetchResults = () => {
    try {
      // Подписка на стандартные тесты
      const qStandard = query(collection(db, "testResults"), orderBy("timestamp", "desc"));
      
      // Подписка на результаты по флагам (в реальном времени)
      const qFlags = query(collection(db, "quiz_results"), orderBy("timestamp", "desc"));

      const unsubStandard = onSnapshot(qStandard, (snapshot) => {
        const standardData = snapshot.docs.map(doc => ({ id: doc.id, source: 'standard', ...doc.data() }));
        updateState(standardData, 'standard');
      });

      const unsubFlags = onSnapshot(qFlags, (snapshot) => {
        const flagsData = snapshot.docs.map(doc => ({ 
            id: doc.id, 
            source: 'flags', 
            ageGroup: "12-15", // Принудительно для старшей группы
            testName: doc.data().quizName || "Код Флага",
            studentEmail: doc.data().studentName,
            ...doc.data() 
        }));
        updateState(flagsData, 'flags');
      });

      return () => { unsubStandard(); unsubFlags(); };
    } catch (error) {
      console.error("Ошибка при получении данных:", error)
    }
  }

  // Вспомогательная функция для слияния данных из разных источников
  // eslint-disable-next-line no-unused-vars
  const [sourceData, setSourceData] = useState({ standard: [], flags: [] });
  
  const updateState = (data, source) => {
    setSourceData(prev => {
        const newState = { ...prev, [source]: data };
        const combined = [...newState.standard, ...newState.flags].sort((a, b) => 
            (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0)
        );
        setResults(combined);
        return newState;
    });
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchResults() }, [])

  const handleSelectChange = (id, value) => {
    setPendingGrades(prev => ({ ...prev, [id]: value }));
  }

  const confirmGrade = async (id, source) => {
    const newGrade = pendingGrades[id];
    if (!newGrade) return;
    try {
      // Обновляем в нужной коллекции в зависимости от источника
      const collectionName = source === 'flags' ? "quiz_results" : "testResults";
      await updateDoc(doc(db, collectionName, id), { grade: newGrade });
      
      setResults(results.map(r => r.id === id ? { ...r, grade: newGrade } : r));
      const updatedPending = { ...pendingGrades };
      delete updatedPending[id];
      setPendingGrades(updatedPending);
    } catch (error) {
      console.error("Ошибка при сохранении оценки:", error);
    }
  }

  const handleDelete = async (id, source) => {
    if (window.confirm("Ты уверен, что хочешь удалить этот результат?")) {
      try {
        const collectionName = source === 'flags' ? "quiz_results" : "testResults";
        await deleteDoc(doc(db, collectionName, id))
        setResults(results.filter(r => r.id !== id))
      } catch (error) {
        console.error("Ошибка при удалении:", error)
      }
    }
  }

  const getGradeColor = (grade) => {
    if (grade === 5) return "#4caf50";
    if (grade === 4) return "#2196f3";
    if (grade === 3) return "#ff9800";
    return "#f44336";
  }

  const filteredResults = results.filter(r => r.ageGroup === ageGroups[tabValue])

  return (
    <Container maxWidth="lg" sx={{ mt: 5, mb: 5 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 4, color: '#1a237e', textAlign: 'center' }}>
        👨‍🏫 Журнал преподавателя: ГеоДети
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={(e, val) => setTabValue(val)} 
          centered 
          textColor="primary" 
          indicatorColor="primary"
        >
          <Tab label="6-9 лет" sx={{ fontWeight: 'bold' }} />
          <Tab label="9-12 лет" sx={{ fontWeight: 'bold' }} />
          <Tab label="12-15 лет" sx={{ fontWeight: 'bold' }} />
        </Tabs>
      </Box>

      

      <TableContainer component={Paper} sx={{ borderRadius: '20px', boxShadow: '0px 10px 30px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ bgcolor: '#f5f7fa' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Студент</TableCell>
              <TableCell sx={{ fontWeight: 'bold', color: '#555' }}>Название теста</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: '#555' }}>Баллы</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', color: '#555' }}>Статус / Оценка</TableCell>
              <TableCell align="right" sx={{ fontWeight: 'bold', color: '#555' }}>Действия</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredResults.map((r) => {
              const currentGrade = pendingGrades[r.id] || r.grade || "";
              const isGraded = !!r.grade;
              const hasChanged = pendingGrades[r.id] !== undefined;

              return (
                <TableRow key={r.id} hover sx={{ height: '70px' }}>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                        {r.source === 'flags' && <Avatar sx={{ width: 24, height: 24, bgcolor: '#fbc02d' }}><FlagIcon sx={{ fontSize: 16 }} /></Avatar>}
                        <Typography variant="body2">{r.studentEmail || "Ученик"}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    {r.testName}
                    {r.source === 'flags' && <Chip label="Квиз" size="small" sx={{ ml: 1, height: 18, fontSize: 10 }} color="warning" variant="outlined" />}
                  </TableCell>
                  <TableCell align="center">
                    <Typography sx={{ fontWeight: 'bold' }}>
                      {r.score} / {r.total || 15}
                    </Typography>
                  </TableCell>
                  
                  <TableCell align="center">
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                      {!isGraded && !hasChanged && (
                        <Tooltip title="Требуется оценка!">
                          <ReportProblemIcon sx={{ color: '#ff9800' }} />
                        </Tooltip>
                      )}

                      <FormControl size="small" sx={{ minWidth: 70 }}>
                        <Select
                          value={currentGrade}
                          onChange={(e) => handleSelectChange(r.id, e.target.value)}
                          sx={{ 
                            borderRadius: '10px', fontWeight: 'bold',
                            color: getGradeColor(currentGrade), height: '40px'
                          }}
                        >
                          {[2, 3, 4, 5].map((num) => (
                            <MenuItem key={num} value={num} sx={{ fontWeight: 'bold' }}>{num}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      
                      <Fade in={hasChanged}>
                        <IconButton onClick={() => confirmGrade(r.id, r.source)} color="success" size="small">
                          <SaveIcon />
                        </IconButton>
                      </Fade>
                    </Box>
                  </TableCell>

                  <TableCell align="right">
                    {isGraded ? (
                      <IconButton onClick={() => handleDelete(r.id, r.source)} color="error" size="small">
                        <DeleteIcon />
                      </IconButton>
                    ) : (
                      <Typography variant="caption" color="text.disabled">Оцените</Typography>
                    )}
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
        
        {filteredResults.length === 0 && (
          <Box sx={{ p: 5, textAlign: 'center' }}>
            <Typography variant="h6" color="textSecondary">В группе {ageGroups[tabValue]} лет пока нет результатов</Typography>
          </Box>
        )}
      </TableContainer>
    </Container>
  )
}

export default TeacherPage;