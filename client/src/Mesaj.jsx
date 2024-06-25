import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Container, Typography, Paper, Box, TextField, Button } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';

function Mesaj() {

    const [doctor, setDoctor] = useState('');
    const [message, setMessage] = useState('');
    const { email } = useParams();

    useEffect(() => {
        axios.get(`http://localhost:3001/user/${email}`)
          .then(response => {
            console.log(response.data.doctor); 
            if (response.data) {
              const {doctor} = response.data.doctor;
              setDoctor(doctor);
            }
          })
          .catch(error => {
            console.error('Error fetching user data:', error);
          });
      }, [email]);

    const handleInputChange = (e) => {
        setMessage(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:3001/Send-email', { doctor, message, email })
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
                <Container sx={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: 600 }}>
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
                            <Button variant="contained" color="primary" type="submit" fullWidth>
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

export default Mesaj;
