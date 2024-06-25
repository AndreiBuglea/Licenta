import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Container, Card, CardActionArea, CardContent, Grid, Avatar, Stack, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Button, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Header from './components/Header';
import Footer from './components/Footer';


const Home_Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const { email } = useParams();
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    useEffect(() => {
        axios.get(`http://localhost:3001/home/employees`)
            .then(response => setDoctors(response.data))
            .catch(err => console.error(err));

        axios.get(`http://localhost:3001/user/${email}`)
            .then(response => {
                if (response.data.doctor) {
                    const doctor = response.data.doctor;
                    const nameDoc =response.data.name;
                    setSelectedDoctor(doctor);
                    setOpen(true); 
                }
            })
            .catch(err => console.error(err));
        
    }, [email]);

    const handleDoctorSelection = (demail) => {
        axios.put(`http://localhost:3001/home/employees/${email}`, { demail })
            .then(response => {
                console.log("Response:", response.data);
                navigate(`/home/${email}`);
            })
            .catch(err => console.error(err));
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleLogout = () => {
        navigate('/login');
    };

    return (

        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
            <Header/>
            <Container sx={{ mt: 4, mb: 4, flex: '1 0 auto' }}>
                <Typography variant="h4" gutterBottom>
                    Alege un doctor:
                </Typography>
                <Grid container spacing={2}>
                    {doctors.map((doctor, index) => (
                        <Grid item xs={10} sm={8} md={3} key={index}>
                            <Card sx={{
                                width: '100%',
                                backgroundColor: '#bbdefb', 
                                ':hover': {
                                    backgroundColor: '#90caf9', 
                                },
                                transition: 'transform 0.3s, box-shadow 0.3s', 
                                '&:hover': {
                                    transform: 'translateY(-5px)', 
                                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', 
                                },
                                boxShadow: '0 3px 5px 2px rgba(0, 0, 0, 0.1)', 
                                borderRadius: '12px',
                            }}>
                                <CardActionArea onClick={() => handleDoctorSelection(doctor.email)}>
                                    <Stack direction="column" spacing={2} alignItems="center">
                                        <Avatar
                                            sx={{ width: 100, height: 100 }}
                                            src={doctor.profilePicture ? `http://localhost:3001/${doctor.profilePicture}` : 'https://via.placeholder.com/100'}
                                            alt="Profile Picture"
                                        />
                                        <CardContent sx={{ padding: '16px' }}>
                                            <Typography variant="h5" component="div">
                                                {doctor.name}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {doctor.email}
                                            </Typography>
                                        </CardContent>
                                    </Stack>
                                </CardActionArea>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
                {selectedDoctor && (
                    <Dialog open={open} onClose={handleClose}>
                        <DialogTitle>{"Doctor Already Selected"}</DialogTitle>
                        <DialogContent>
                            <DialogContentText>
                                Ai ales deja un doctor. Daca alegi altul, tot istoricul raspunsurilor va aparea noului doctor.
                                <br />

                                <b>Doctor ales: {selectedDoctor}</b>
                                
                            </DialogContentText>
                        </DialogContent>
                        <DialogActions>
                            <Button onClick={handleClose} color="primary">
                                OK
                            </Button>
                        </DialogActions>
                    </Dialog>
                )}
            </Container>
            
            <Footer/>
        </Box>
    );
}

export default Home_Doctors;
