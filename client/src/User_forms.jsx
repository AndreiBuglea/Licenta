import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import { Container, Typography, Card, CardActions, CardContent, Button, Paper, Grid, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Header from './components/Header';
import Footer from './components/Footer';

function User_forms() {
    const [titles, setTitles] = useState([]);
    const [name, setName] = useState('');
    const { email} = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:3001/homedoc/complete/${email}`)
            .then(response => {
                setTitles(response.data.titles);
                setName(response.data.name);
            })
            .catch(err => console.log(err));
    }, [email]);

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <>
            <Header/>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
                <Container sx={{ flex: 1, py: 4 }}>
                    <Paper elevation={3} sx={{ p: 3 }}>
                        <Typography variant="h4" gutterBottom>
                            Formularele completate de: {name}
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
                    
                </Container>
                <Footer/>
            </Box>
        </>
    );
}

export default User_forms;
