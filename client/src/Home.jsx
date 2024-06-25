import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Paper, Box, Chip, AppBar, Toolbar, IconButton } from '@mui/material';
import Header from "./components/Header";
import Footer from "./components/Footer";

function Home() {
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState([]);
    const [score, setScore] = useState([]);
    const [sumScore, setSumScore] = useState(0);
    const [k, setK] = useState(0);
    const [name, setName] = useState('');
    const { title } = useParams();
    const { email } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (title) {
            axios.get(`http://localhost:3001/home/${title}/${email}`)
                .then(r => setQuestions(r.data))
                .catch(err => console.error(err));
        }



    }, [title]);

    

    const handleSubmit = (e) => {
        e.preventDefault();

        const currentDate = new Date().toLocaleString('en-US', {
            day: 'numeric',
            month: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });

        if (k < questions.length) {
            alert("All questions are mandatory");
        } else {
            //------------
            axios.post(`http://localhost:3001/home/${title}/${email}`, { answers, score, q: questions.map(q => q.question), title, currentDate, sumScore})
            //------------
                .then(data => {
                    console.log(data);
                    setAnswers([]);
                    setScore([]);
                    setSumScore(0);
                    setK(0);
                    navigate(`/home/rezultat/${email}/${title}`);
                    setName('');

                })
                .catch(err => console.error(err));
        }
    };

    const handleSelect = (index, answer, value, question) => {
        setAnswers(prevAnswers => {
            const updatedAnswers = [...prevAnswers];
            updatedAnswers[index] = answer;
            return updatedAnswers;
        });
        setScore(prevScores => {
            const updatedScores = [...prevScores];
            updatedScores[index] = value;
            return updatedScores;
        });
        setSumScore(prevSum => prevSum + value);
        setK(k + 1);
    };

    

    return (
        <>
            <Header/>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>

            <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', mt: 4, mb: 8 }}>
            <Paper elevation={3} sx={{ p: 3, width: '100%', maxWidth: '100%' }}>
                    <Typography variant="h4" gutterBottom>
                        Formular: {title}
                    </Typography>
                    {questions.map((question, index) => (
                        <Box key={question._id} sx={{ mt: 2 }}>
                            <Typography>{index + 1}) {question.question}</Typography>
                            <Box>
                                {question.answers.map((answer, i) => (
                                    <Chip 
                                        key={i} 
                                        label={answer} 
                                        onClick={() => handleSelect(index, answer, question.values[i], question.question)} 
                                        color={answers[index] === answer ? 'primary' : 'default'} 
                                        sx={{ margin: '5px', cursor: 'pointer' }} 
                                        variant="outlined"
                                    />
                                ))}
                            </Box>
                        </Box>
                    ))}
                    <Button to="/home/alegere" variant="contained" color="primary" sx={{ mt: 2 }} fullWidth onClick={handleSubmit}>
                        Trimite formular
                    </Button>
                </Paper>
            </Container>
            </Box>
            <Footer/>
        </>
    );
}

export default Home;
