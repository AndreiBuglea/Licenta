import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Card, CardActionArea, CardContent, Typography, Container, Grid, Avatar, Stack, Box } from '@mui/material';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Header from "./components/Header";
import Footer from "./components/Footer";

function See_Results({ loggedInEmail }) {
    const [users, setUsers] = useState([]);
    const { mail } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:3001/homedoc/results/${mail}`)
            .then(response => setUsers(response.data))
            .catch(err => console.log(err));
    }, [mail]);

    const handleLogout = () => {
        navigate('/login');
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
            <Header />
            <Container sx={{ flexGrow: 1 }}>
                <Typography variant="h4" gutterBottom>
                    Utilizatori :
                </Typography>
                <Grid container spacing={2}>
                    {users && users.map((user, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <Link to={`/homedoc/complete/${user.email}/${mail}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <Card sx={{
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
                                    <CardActionArea>
                                        <Stack direction="column" spacing={2} alignItems="center" sx={{ padding: '16px' }}>
                                            <Avatar
                                                sx={{ width: 100, height: 100 }}
                                                src={user.profilePicture ? `http://localhost:3001/${user.profilePicture}` : 'https://via.placeholder.com/100'}
                                                alt="Profile Picture"
                                            />
                                            <CardContent sx={{ textAlign: 'center' }}>
                                                <Typography gutterBottom variant="h5" component="div">
                                                    {user.name}
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {user.email}
                                                </Typography>
                                            </CardContent>
                                        </Stack>
                                    </CardActionArea>
                                </Card>
                            </Link>
                        </Grid>
                    ))}
                </Grid>
            </Container>
            <Footer />
        </Box>
    );
}

export default See_Results;
