import { useEffect, useState } from "react"
import { collection, addDoc, getDocs, deleteDoc, doc } from "firebase/firestore"
import { db } from "../services/firebase"
import { uploadQuestionsToFirebase } from "../data/uploadScript"

import {
  TextField,
  Button,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from "@mui/material"

function AdminPage() {

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [ageGroup, setAgeGroup] = useState("")

  const [lessons, setLessons] = useState([])

  const fetchLessons = async () => {
    const querySnapshot = await getDocs(collection(db, "lessons"))

    const lessonsData = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))

    setLessons(lessonsData)
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchLessons()
  }, [])

  const handleAddLesson = async () => {

    if (!title || !content || !ageGroup) {
      alert("Fill all fields")
      return
    }

    await addDoc(collection(db, "lessons"), {
      title,
      content,
      imageUrl,
      ageGroup
    })

    setTitle("")
    setContent("")
    setImageUrl("")
    setAgeGroup("")

    fetchLessons()
  }

  const handleDeleteLesson = async (id) => {

    await deleteDoc(doc(db, "lessons", id))

    fetchLessons()
  }

  return (
    <div>

      <Typography variant="h4" sx={{ mb: 3 }}>
        Admin Panel
      </Typography>

      <Box sx={{ maxWidth: 500, mb: 4 }}>

        <TextField
          label="Lesson Title"
          fullWidth
          margin="normal"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <TextField
          label="Lesson Content"
          fullWidth
          margin="normal"
          multiline
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <TextField
          label="Image URL"
          fullWidth
          margin="normal"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
        />

        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel>Age Group</InputLabel>

          <Select
            value={ageGroup}
            label="Age Group"
            onChange={(e) => setAgeGroup(e.target.value)}
          >
            <MenuItem value="6-9">6-9</MenuItem>
            <MenuItem value="9-12">9-12</MenuItem>
            <MenuItem value="12-15">12-15</MenuItem>
          </Select>

        </FormControl>

        <Button
          variant="contained"
          sx={{ mt: 2 }}
          onClick={handleAddLesson}
        >
          Add Lesson
        </Button>

      </Box>

      <Grid container spacing={3}>

        {lessons.map((lesson) => (

          <Grid item xs={12} md={4} key={lesson.id}>

            <Card>

              {lesson.imageUrl && (
                <CardMedia
                  component="img"
                  image={lesson.imageUrl}
                  alt={lesson.title}
                  sx={{
                    height: 180,
                    objectFit: "cover"
                  }}
                />
              )}

              <CardContent>

                <Typography variant="h6">
                  {lesson.title}
                </Typography>

                <Typography variant="body2">
                  {lesson.content}
                </Typography>

                <Typography variant="caption">
                  Age group: {lesson.ageGroup}
                </Typography>

              </CardContent>

              <CardActions>

                <Button
                  color="error"
                  onClick={() => handleDeleteLesson(lesson.id)}
                >
                  Delete
                </Button>

              </CardActions>

            </Card>

          </Grid>

        ))}

      </Grid>
<Button 
  variant="contained" 
  color="warning" 
  onClick={uploadQuestionsToFirebase}
  sx={{ mt: 4, borderRadius: '15px', fontWeight: 900 }}
>
  Инициализировать базу вопросов
</Button>
    </div>
  )
}

export default AdminPage