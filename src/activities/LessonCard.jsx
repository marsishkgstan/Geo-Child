import { Card, CardContent, Typography, Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";

const LessonCard = ({ title, icon, path }) => {
  const navigate = useNavigate();
  return (
    /* Используем объект size вместо отдельных пропсов xs, sm, md.
      Проп 'item' в новых версиях больше не нужен.
    */
    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
      <Card sx={{ 
        borderRadius: '20px', 
        textAlign: 'center', 
        p: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography variant="h3">{icon}</Typography>
          <Typography variant="h6" sx={{ my: 2, fontWeight: 'bold' }}>
            {title}
          </Typography>
        </CardContent>
        <Button 
          variant="contained" 
          fullWidth 
          onClick={() => navigate(path)}
          sx={{ borderRadius: '12px' }}
        >
          Открыть
        </Button>
      </Card>
    </Grid>
  );
};

export default LessonCard;