import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom';
import { TextField, Button, Typography, Container, Grid, Card, CardContent, CardActions, Paper, Box } from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import Header from './components/Header';
import Footer from './components/Footer';

const Creare_form = () => {
  const [questions, setQuestions] = useState([]);
  const [newQuestion, setNewQuestion] = useState('');
  const [title, setTitle] = useState('');
  const [numberOfAnswers, setNumberOfAnswers] = useState('');
  const [answers, setAnswers] = useState([]);
  const [values, setValues] = useState([]);
  const [id, setId] = useState('');
  const { email } = useParams();
  const navigate = useNavigate();

  const normalizeString = (str) => {
    return str.replace(/[^a-zA-Z0-9]/g, '');
  };

  const updateId = (title, question) => {
    const normalizedQuestion = normalizeString(question);
    const normalizedTitle = normalizeString(title);

    setId(`${normalizedTitle}${normalizedQuestion}`);
  };

  useEffect(() => {
    updateId(title, newQuestion);
  }, [title, newQuestion]);

  const handleInputChange = (event) => {
    const question = event.target.value;
    setNewQuestion(question);
  };

  const handleTitleChange = (event) => {
    const title = event.target.value;
    const validTitle = title.replace(/[^a-zA-Z0-9 ]/g, ''); 
    setTitle(validTitle);
  };

  const handleNumberChange = (event) => {
    const num = Number(event.target.value);
    setNumberOfAnswers(num);
    setAnswers(Array(num).fill(''));
    setValues(Array(num).fill(''));
  };

  const handleAChange = (event, index) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index] = event.target.value;
    setAnswers(updatedAnswers);
  };

  const handleBChange = (event, index) => {
    const updatedValues = [...values];
    if (Number(event.target.value) >= 0)
      updatedValues[index] = Number(event.target.value);
    setValues(updatedValues);
  };

  const validateForm = () => {
    if (!title.trim() || !newQuestion.trim() || numberOfAnswers <= 0) {
      alert("Title, question, and number of answers are required.");
      return false;
    }

    for (let i = 0; i < answers.length; i++) {
      if (!answers[i].trim() || values[i] === '') {
        alert("All answers and their corresponding values are required.");
        return false;
      }
    }

    return true;
  };

  const handleAddQuestion = async () => {
    if (!validateForm()) {
      return;
    }

    const n = {
      title: title,
      question: newQuestion,
      answers: answers,
      values: values,
      id: id,
    };

    try {
      const res = await axios.post('http://localhost:3001/homedoc/form', { n });
      console.log(res);
      if (res.data.message === 'Question already added') {
        alert('Question already added');
        return;
      } else {
        setQuestions(prevQ => [...prevQ, n]);
        setTitle('');
        setNewQuestion('');
        setNumberOfAnswers('');
        setAnswers([]);
        setValues([]);
        setId('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <Header />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
        <Container sx={{ flex: 1, py: 4 }}>
          <Paper elevation={3} sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>Creeaza formular</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Introdu titlul chestionarului"
                  variant="outlined"
                  value={title}
                  onChange={handleTitleChange}
                  required
                  error={!title.trim()}
                  helperText={!title.trim() ? "Camp obligatoriu" : ""}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Introdu intrebarea"
                  variant="outlined"
                  value={newQuestion}
                  onChange={handleInputChange}
                  required
                  error={!newQuestion.trim()}
                  helperText={!newQuestion.trim() ? "Camp obligatoriu" : ""}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Numarul de intrebari"
                  type="number"
                  variant="outlined"
                  value={numberOfAnswers}
                  onChange={handleNumberChange}
                  required
                  error={!numberOfAnswers || numberOfAnswers < 0}
                  helperText={!numberOfAnswers ? "Camp obligatoriu" : ""}
                />
              </Grid>
              {answers.map((answer, index) => (
                <React.Fragment key={index}>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label={`Raspuns ${index + 1}`}
                      variant="outlined"
                      value={answer}
                      onChange={(event) => handleAChange(event, index)}
                      required
                      error={!answer.trim()}
                      helperText={!answer.trim() ? "Camp obligatoriu" : ""}
                    />
                  </Grid>
                  <Grid item xs={6}>
                    <TextField
                      fullWidth
                      label={`Valoare ${index + 1}`}
                      type="number"
                      variant="outlined"
                      value={values[index]}
                      onChange={(event) => handleBChange(event, index)}
                      required
                      error={values[index] === '' || values[index] < 0}
                      helperText={values[index] === '' || values[index] < 0 ? "Camp obligatoriu" : ""}
                    />
                  </Grid>
                </React.Fragment>
              ))}
              <Grid item xs={12}>
                <Button variant="contained" startIcon={<AddCircleOutlineIcon />} onClick={handleAddQuestion}>
                  Creeaza
                </Button>
              </Grid>
            </Grid>
            {questions.length > 0 && (
              <Typography variant="h5" gutterBottom sx={{ mt: 4 }}>Intrebari adaugate:</Typography>
            )}
            <Grid container spacing={2}>
              {questions.map((question, index) => (
                <Grid item xs={12} key={index}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                        Titlu: {question.title}
                      </Typography>
                      <Typography>Intrebare: {question.question}</Typography>
                      <Typography>Raspunsuri: {question.answers.join(', ')}</Typography>
                      <Typography>Valori: {question.values.join(', ')}</Typography>
                      <Typography>ID: {question.id}</Typography>
                    </CardContent>
                    <CardActions>
                      <Button component={RouterLink} to={`/homedoc/modificare/intrebare/${question.id}/${email}`} size="small" variant="outlined">
                        Modifica intrebare
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Container>
        <Footer />
      </Box>
    </>
  );
};

export default Creare_form;
