import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Container, Typography, Button, List, ListItem, ListItemText, Paper, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Header from "./components/Header";
import Footer from "./components/Footer";

function SeeQuestions() {
    const [titles, setTitles] = useState([]);
    const { email } = useParams();

    useEffect(() => {
        axios.get('http://localhost:3001/homedoc/questions')
            .then(r => setTitles(r.data))
            .catch(err => console.error(err));
    }, []);

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <>
            <Header/>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
            <Container sx={{ flex: 1, py: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <Paper elevation={3} sx={{ minWidth: 300, p: 3 }}>
                        <Typography variant="h4" gutterBottom>
                            Formulare
                        </Typography>
                        <List>
                            {Array.isArray(titles) && titles.length > 0 ? (
                                titles.map((title, index) => (
                                    <ListItem key={index} divider>
                                        <ListItemText primary={`Title: ${title}`} />
                                        <Button variant="outlined" component={RouterLink} to={`/homedoc/questions/${email}/${title}`}>
                                            See
                                        </Button>
                                    </ListItem>
                                ))
                            ) : (
                                <ListItem>
                                    <ListItemText primary="No titles available" />
                                </ListItem>
                            )}
                        </List>
                        
                    </Paper>
                </Container>
                <Footer/>
            </Box>
        </>
    );
}

export default SeeQuestions;
