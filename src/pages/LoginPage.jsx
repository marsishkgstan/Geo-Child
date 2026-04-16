import { useState } from "react"
import { 
  TextField, Button, Box, Typography, Alert, Divider, 
  Paper, InputAdornment, Container, CircularProgress 
} from "@mui/material"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth, db } from "../services/firebase"
import { useNavigate } from "react-router-dom"
import { doc, getDoc } from "firebase/firestore"
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import MapIcon from '@mui/icons-material/Map';

function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (customEmail, customPassword) => {
    try {
      setError("")
      setLoading(true)
      const userCredential = await signInWithEmailAndPassword(
        auth,
        customEmail || email,
        customPassword || password
      )
      const uid = userCredential.user.uid
      const docRef = doc(db, "users", uid)
      const docSnap = await getDoc(docRef)

      if (docSnap.exists()) {
        const role = docSnap.data().role
        if (role === "admin") navigate("/admin")
        else if (role === "teacher") navigate("/teacher")
        else if (role === "student") navigate("/student")
      }
    } catch (err) {
      console.error(err)
      setError("Ошибка авторизации. Проверьте данные.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      background: "linear-gradient(135deg, #1a237e 0%, #0288d1 100%)", // Глубокий синий градиент
      p: 2
    }}>
      <Container maxWidth="xs">
        <Paper elevation={10} sx={{ 
          p: 4, 
          borderRadius: 4, 
          textAlign: "center",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.95)"
        }}>
          {/* Логотип или Иконка */}
          <Box sx={{ mb: 2, display: 'inline-flex', p: 1.5, borderRadius: '50%', bgcolor: '#e3f2fd' }}>
            <MapIcon sx={{ fontSize: 40, color: '#1976d2' }} />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1, color: '#1a237e' }}>
            Geo-Child
          </Typography>
          <Typography variant="body2" sx={{ mb: 3, color: 'text.secondary' }}>
            Добро пожаловать в мир открытий!
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>{error}</Alert>}

          <TextField
            label="Электронная почта"
            fullWidth
            margin="normal"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
          />

          <TextField
            label="Пароль"
            type="password"
            fullWidth
            margin="normal"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon color="action" />
                </InputAdornment>
              ),
            }}
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: 3 } }}
          />

          <Button
            variant="contained"
            fullWidth
            size="large"
            sx={{ 
              mt: 3, 
              mb: 2, 
              borderRadius: 3, 
              height: 56, 
              fontSize: '1.1rem',
              fontWeight: 'bold',
              textTransform: 'none',
              boxShadow: '0 4px 14px 0 rgba(0,118,255,0.39)'
            }}
            onClick={() => handleLogin()}
            disabled={loading}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : "Войти"}
          </Button>

          <Divider sx={{ my: 3 }}>
            <Typography variant="caption" color="text.secondary">БЫСТРЫЙ ВХОД (DEV)</Typography>
          </Divider>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button
              fullWidth
              variant="text"
              size="small"
              onClick={() => handleLogin("admin@geochild.com", "12345678")}
              sx={{ color: '#546e7a' }}
            >
              Вход как Админ
            </Button>
            <Button
              fullWidth
              variant="text"
              size="small"
              onClick={() => handleLogin("teacher@geochild.com", "12345678")}
              sx={{ color: '#546e7a' }}
            >
              Вход как Учитель
            </Button>
            <Button
              fullWidth
              variant="text"
              size="small"
              onClick={() => handleLogin("student@geochild.com", "12345678")}
              sx={{ color: '#546e7a' }}
            >
              Вход как Ученик
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}

export default LoginPage