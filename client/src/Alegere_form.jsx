import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link as RouterLink, useParams } from 'react-router-dom';
import { Container, Typography, Button, List, ListItem, ListItemText, Paper, Link, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Header from "./components/Header";
import Footer from "./components/Footer";

function Alegere_Form() {
    const [titles, setTitles] = useState([]);
    const { email } = useParams();

    useEffect(() => {
        axios.get('http://localhost:3001/homedoc/questions')
            .then(r => setTitles(r.data))
            .catch(err => console.error(err));
    }, []);

    
    return (
        <>
            <Header/>
            <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>

            <Container sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', justifyContent: 'center', mt: 4 }}>
                <Paper elevation={3} sx={{ minWidth: 300, p: 3, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
                        Formulare
                    </Typography>
                    <List sx={{ width: '100%' }}>
                        {Array.isArray(titles) && titles.length > 0 ? (
                            titles.map((title, index) => (
                                <ListItem key={index} divider sx={{ mb: 2 }}>
                                    <ListItemText primary={title} />
                                    <Button variant="contained" color="primary" component={RouterLink} to={`/home/${title}/${email}`}>
                                        Vezi formular
                                    </Button>
                                </ListItem>
                            ))
                        ) : (
                            <Typography>Formulare indisponibile</Typography>
                        )}
                    </List>
                </Paper>
            </Container>
            </Box>
            <Footer/>
        </>
    );
}

export default Alegere_Form;
