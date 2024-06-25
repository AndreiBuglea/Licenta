import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import { Container, Typography, Card, CardActions, CardContent, Button, Paper, Grid, Box, TextField } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';

function SeeQuestions() {
    const [titles, setTitles] = useState([]);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const { email, demail } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:3001/homedoc/complete/${email}`)
            .then(response => {
                setTitles(response.data.titles);
                setName(response.data.name);
            })
            .catch(err => console.log(err));
    }, [email]);

    const handleInputChange = (e) => {
        setMessage(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:3001/send-email', { demail, message, email })
            .then(response => {
                alert('Mesaj trimis cu succes!');
                setMessage('');
            })
            .catch(err => console.log('Eroare la trimiterea mesajului: ', err));
    };

    return (
        <>
            <Header/>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
                <Container sx={{ flex: 1, py: 4 }}>
                    <Paper elevation={3} sx={{ p: 3 }}>
                        <Typography variant="h4" gutterBottom>
                            Formulare completate de utilizatorul: {name}
                        </Typography>
                        <Grid container spacing={2}>
                            {Array.isArray(titles) && titles.length > 0 ? (
                                titles.map((title, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <Card sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            flexDirection: 'column',
                                            height: '100%',
                                            backgroundColor: '#e0f7fa',
                                            transition: 'transform 0.3s, box-shadow 0.3s',
                                            '&:hover': {
                                                backgroundColor: '#b2ebf2',
                                                transform: 'translateY(-5px)',
                                                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                                            }
                                        }}>
                                            <CardContent>
                                                <Typography gutterBottom variant="h6" component="div">
                                                    <b>Titlu:</b> {title}
                                                </Typography>
                                            </CardContent>
                                            <CardActions>
                                                <Button size="small" variant="contained" component={RouterLink} to={`/homedoc/user-details/${email}/${title}`}>
                                                    See
                                                </Button>
                                            </CardActions>
                                        </Card>
                                    </Grid>
                                ))
                            ) : (
                                <Typography>No titles available</Typography>
                            )}
                        </Grid>
                    </Paper>
                    <Paper elevation={3} sx={{ p: 3, mt: 4 }}>
                        <Typography variant="h5" gutterBottom>
                            Trimite un mesaj utilizatorului
                        </Typography>
                        <form onSubmit={handleSubmit}>
                            <TextField
                                label="Mesaj"
                                variant="outlined"
                                fullWidth
                                multiline
                                rows={4}
                                value={message}
                                onChange={handleInputChange}
                                sx={{ mb: 2 }}
                            />
                            <Button variant="contained" color="primary" type="submit">
                                Trimite mesaj
                            </Button>
                        </form>
                    </Paper>
                </Container>
                <Footer/>
            </Box>
        </>
    );
}

export default SeeQuestions;
