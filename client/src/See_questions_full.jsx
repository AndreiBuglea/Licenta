import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import {
  Container, Typography, Button, List, ListItem, ListItemText, CircularProgress,
  Paper, Box, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField, Grid, Card, CardContent, CardHeader
} from '@mui/material';
import Header from "./components/Header";
import Footer from "./components/Footer";

function See_Questions_Full() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { title, email } = useParams();
  const navigate = useNavigate();

  const [openDialog, setOpenDialog] = useState(false);
  const [numberOfIntervals, setNumberOfIntervals] = useState(0);
  const [intervals, setIntervals] = useState([]);
  const [tempIntervals, setTempIntervals] = useState([]);

  const normalizeString = (str) => {
    return str.replace(/[^a-zA-Z0-9]/g, '');
  };

  const updateId = (title, question) => {
    const normalizedTitle = normalizeString(title);
    const normalizedQuestion = normalizeString(question);
    return `${normalizedTitle}${normalizedQuestion}`;
  };

  useEffect(() => {
    if (title) {
      axios.get(`http://localhost:3001/homedoc/questions/${title}`)
        .then(response => {
          const fetchedQuestions = response.data.map((question) => ({
            ...question,
            id: updateId(title, question.question)
          }));
          setQuestions(fetchedQuestions);

          if (fetchedQuestions.length > 0 && fetchedQuestions[0].intervals) {
            setIntervals(fetchedQuestions[0].intervals);
            setNumberOfIntervals(fetchedQuestions[0].intervals.length);
          }

          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setError('Failed to fetch questions');
          setLoading(false);
        });
    }
  }, [title]);

  async function deleteQuestion(e, index) {
    e.preventDefault();
    const questionToDelete = questions[index];

    try {
      await axios.delete(`http://localhost:3001/homedoc/questions/${title}`, { data: questionToDelete });
      setQuestions((prevQuestions) => prevQuestions.filter((_, i) => i !== index));
    } catch (err) {
      console.error('Error deleting question:', err);
      setError('Error deleting question');
    }
  }

  const handleOpenDialog = () => {
    setTempIntervals(intervals); 
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleNumberOfIntervalsChange = (event) => {
    const num = Number(event.target.value);
    setNumberOfIntervals(num);
    setTempIntervals(Array(num).fill({ min: '', max: '', diagnosis: '' }));
  };

  const handleIntervalChange = (event, index, field) => {
    const updatedIntervals = [...tempIntervals];
    updatedIntervals[index] = { ...updatedIntervals[index], [field]: event.target.value };
    setTempIntervals(updatedIntervals);
  };

  const handleAddIntervals = async () => {
    try {
      await axios.put(`http://localhost:3001/homedoc/questions/intervals/${title}`, { intervals: tempIntervals });
      setIntervals(tempIntervals);
      setQuestions((prevQuestions) =>
        prevQuestions.map((question) => ({
          ...question,
          intervals: tempIntervals,
        }))
      );
      handleCloseDialog();
    } catch (err) {
      console.error('Error adding intervals:', err);
      setError('Error adding intervals');
    }
  };

  return (
    <>
      <Header />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
        <Container sx={{ flex: 1, py: 4 }}>
          <Paper elevation={3} sx={{ p: 3 }}>
            <Typography variant="h4" gutterBottom>
              Intrebari pentru formularul {title}
            </Typography>
            {loading ? (
              <CircularProgress />
            ) : error ? (
              <Typography color="error">{error}</Typography>
            ) : (
              <List>
                {questions.length > 0 ? (
                  questions.map((question, index) => (
                    <ListItem key={index} divider>
                      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                        <Box sx={{ flexGrow: 1, marginRight: 2 }}>
                          <Typography>{index + 1})</Typography>
                          <ListItemText
                            primary={`Intrebare: ${question.question}`}
                            secondary={`Raspunsuri: ${question.answers.join(', ')} - Valori: ${question.values.join(', ')}`}
                          />
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          <Button variant="outlined" color="error" onClick={(e) => deleteQuestion(e, index)} sx={{ minWidth: '100px' }}>
                            Sterge
                          </Button>
                          <Button component={RouterLink} to={`/homedoc/modificare/verificare/${question.id}/${email}`} size="small" variant="outlined" sx={{ minWidth: '100px' }}>
                            Modifica
                          </Button>
                        </Box>
                      </Box>
                    </ListItem>
                  ))
                ) : (
                  <Typography>Intrebari indisponibile</Typography>
                )}
              </List>
            )}
            <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Button 
                variant="contained" 
                color="secondary" 
                onClick={handleOpenDialog}
                sx={{
                  backgroundColor: '#1976d2',
                  '&:hover': {
                    backgroundColor: '#1565c0'
                  }
                }}
              >
                Adauga grile de interpretare
              </Button>
              <Button 
                variant="contained" 
                color="primary" 
                component={RouterLink} 
                to={`/homedoc/form/adaugare/${title}/${email}`}
                sx={{
                  backgroundColor: '#1976d2',
                  '&:hover': {
                    backgroundColor: '#1565c0'
                  }
                }}
              >
                Adauga intrebare
              </Button>
              <Button 
                variant="contained" 
                color="success" 
                component={RouterLink} 
                to={`/homedoc/average/${email}/${title}/graphics`}
                sx={{
                  backgroundColor: '#1976d2',
                  '&:hover': {
                    backgroundColor: '#1565c0'
                  }
                }}
              >
                Vezi graficul statisticilor
              </Button>
            </Box>
          </Paper>
        </Container>

        <Container sx={{ py: 2 }}>
          <Card>
            <CardHeader title="Intervale" />
            <CardContent>
              {intervals.length > 0 ? (
                <List>
                  {intervals.map((interval, index) => (
                    <ListItem key={index}>
                      <ListItemText primary={`Min: ${interval.min}, Max: ${interval.max}, Rezultat: ${interval.diagnosis}`} />
                    </ListItem>
                  ))}
                </List>
              ) : (
                <Typography>Intervale indisponibile</Typography>
              )}
            </CardContent>
          </Card>
        </Container>
      </Box>
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>Adauga intervale</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Creeaza valoarea minima, valoare maxima si rezultatul pentru intervalul respectiv.
          </DialogContentText>
          <TextField
            fullWidth
            label="Numar de intervale"
            type="number"
            variant="outlined"
            value={numberOfIntervals}
            onChange={handleNumberOfIntervalsChange}
            sx={{ my: 2 }}
          />
          {tempIntervals.map((interval, index) => (
            <Grid container spacing={2} key={index}>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label={`Valoare minima ${index + 1}`}
                  type="number"
                  variant="outlined"
                  value={interval.min}
                  onChange={(event) => handleIntervalChange(event, index, 'min')}
                  sx={{ my: 1 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label={`Valoare maxima ${index + 1}`}
                  type="number"
                  variant="outlined"
                  value={interval.max}
                  onChange={(event) => handleIntervalChange(event, index, 'max')}
                  sx={{ my: 1 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  fullWidth
                  label={`Rezultat ${index + 1}`}
                  variant="outlined"
                  value={interval.diagnosis}
                  onChange={(event) => handleIntervalChange(event, index, 'diagnosis')}
                  sx={{ my: 1 }}
                />
              </Grid>
            </Grid>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog} color="primary">
            Anuleaza
          </Button>
          <Button onClick={handleAddIntervals} color="primary">
            Adauga
          </Button>
        </DialogActions>
      </Dialog>
      <Footer />
    </>
  );
}

export default See_Questions_Full;
