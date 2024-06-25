import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams, Link as RouterLink } from 'react-router-dom';
import { Button, TextField, Typography, Container, Card, CardContent, Grid, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Header from './components/Header';
import Footer from './components/Footer';

const EditQuestion = () => {
  const [title, setTitle] = useState('');
  const [question, setQuestion] = useState('');
  const [answers, setAnswers] = useState([]);
  const [values, setValues] = useState([]);
  const { ID, email } = useParams();
  const navigate = useNavigate();

  const [id, setId] = useState('');

  const [lastSavedData, setLastSavedData] = useState({
    title: '',
    question: '',
    answers: [],
    values: [],
  });

  const normalizeString = (str) => {
    return str.replace(/[^a-zA-Z0-9]/g, '');
  };

  const updateId = (title, question) => {
    const normalizedTitle = normalizeString(title);
    const normalizedQuestion = normalizeString(question);
    setId(`${normalizedTitle}${normalizedQuestion}`);
  };

  useEffect(() => {
    axios.get(`http://localhost:3001/homedoc/form/${ID}`)
      .then(response => {
        if (response.data) {
          const { title, question, answers, values, id } = response.data;
          setTitle(title);
          setQuestion(question);
          setAnswers(answers || []);
          setValues(values || []);
          updateId(title, question);
          setLastSavedData({
            title,
            question,
            answers: answers || [],
            values: values || [],
          });
        } else {
          console.error('Error fetching question: No data found');
          alert('No data found for this question.');
        }
      })
      .catch(error => {
        console.error('Error fetching question:', error);
        alert('An error occurred while fetching the question. Please check console for details.');
      });
  }, [ID]);

  const handleTitleChange = (event) => {
    const title = event.target.value;
    const validatedTitle = title.replace(/[^a-zA-Z0-9 ]/g, '');
    setTitle(validatedTitle);
  };

  useEffect(() => {
    updateId(title, question);
  }, [title, question]);

  const validateForm = () => {
    if (!title.trim() || !question.trim()) {
      alert("Title and question are required.");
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

  const handleEditQuestion = () => {
    if (!validateForm()) {
      return;
    }

    axios.put(`http://localhost:3001/homedoc/form/${ID}`, { title, question, answers, values, id })
      .then(() => {
        alert("Question successfully edited");
        setLastSavedData({
          title,
          question,
          answers: [...answers],
          values: [...values],
        });
      })
      .catch((error) => {
        console.error('Error editing question:', error);
        alert(`An error occurred: ${error.response?.data || error.message}`);
      });
  };


  const handleCancel = () => {
    setTitle(lastSavedData.title);
    setQuestion(lastSavedData.question);
    setAnswers([...lastSavedData.answers]);
    setValues([...lastSavedData.values]);
  };

  return (
    <>
      <Header/>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
        <Container maxWidth="sm" sx={{ flex: 1, py: 4 }}>
          <Card variant="outlined" sx={{ mt: 5 }}>
          <CardContent>
              <Typography variant="h4" gutterBottom>
                Editeaza 
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    label="Titlu"
                    variant="outlined"
                    fullWidth
                    value={title}
                    onChange={handleTitleChange}
                    required
                    error={!title.trim()}
                    helperText={!title.trim() ? "Camp obligatoriu" : ""}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Intrebare"
                    variant="outlined"
                    fullWidth
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    required
                    error={!question.trim()}
                    helperText={!question.trim() ? "Camp obligatoriu" : ""}
                  />
                </Grid>
                {answers.map((answer, index) => (
                  <Grid item xs={12} key={index}>
                    <TextField
                      label={`Raspuns ${index + 1}`}
                      variant="outlined"
                      fullWidth
                      value={answer}
                      onChange={(e) => {
                        const updatedAnswers = [...answers];
                        updatedAnswers[index] = e.target.value;
                        setAnswers(updatedAnswers);
                      }}
                      required
                      error={!answer.trim()}
                      helperText={!answer.trim() ? "Camp obligatoriu" : ""}
                    />
                  </Grid>
                ))}
                {values.map((value, index) => (
                  <Grid item xs={12} key={index}>
                    <TextField
                      label={`Valoare ${index + 1}`}
                      variant="outlined"
                      fullWidth
                      value={value}
                      onChange={(e) => {
                        const updatedValues = [...values];
    if (Number(e.target.value) >= 0)
      updatedValues[index] = Number(e.target.value);
    setValues(updatedValues);
                      }}
                      type="number"
                      required
                      error={value === '' || value < 0}
                      helperText={value === '' || value <0 ? "Camp obligatoriu" : ""}
                    />
                  </Grid>
                ))}
              </Grid>
            </CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', m: 2 }}>
              <Button color="primary" variant="contained" onClick={handleEditQuestion} sx={{ m: 1 }}>
                Save
              </Button>
              <Button color="secondary" variant="outlined" onClick={handleCancel} sx={{ m: 1 }}>
                Cancel
              </Button>
            </Box>
          </Card>
        </Container>
        <Footer/>
      </Box>
    </>
  );
};

export default EditQuestion;
