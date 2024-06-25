import * as React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Typography, Container, Box } from '@mui/material';
import Image from './assets/Licenta_img.jpg'; 

function Intro() {
  const navigate = useNavigate();

  const navigateToRegister = () => {
    navigate('/register');
  };

  const navigateToLogin = () => {
    navigate('/login');
  };


  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
    <Container maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <Box
        component="img"
        sx={{
          maxHeight: { xs: 233, md: 167 }, 
          maxWidth: { xs: 350, md: 250 }, 
          marginBottom: 2,
        }}
        alt="Diagnostic Application"
        src={Image} 
      />
      <Typography variant="h4" textAlign="center" gutterBottom>
        STC - Sindrom de Tunel Carpian
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', '& > *': { m: 1 } }}>
        <Button variant="contained" onClick={navigateToRegister} sx={{ borderRadius: 0 }}>
          SignUp
        </Button>
        <Button variant="contained" onClick={navigateToLogin} sx={{ borderRadius: 0 }}>
          Login
        </Button>
      </Box>
    </Container>
    </Box>
  );
}

export default Intro;
