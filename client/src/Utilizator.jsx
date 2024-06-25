import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Stack, Card, CardContent, Avatar, TextField, IconButton, Grid, Box } from '@mui/material';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import Header from './components/Header';
import Footer from './components/Footer';


const Utilizator = () => {
  const { email } = useParams();
  const navigate = useNavigate();
  const [profilePicture, setProfilePicture] = useState(null);
  const [name, setName] = useState('');
  const [doctor, setDoctor] = useState('');

  useEffect(() => {
    axios.get(`http://localhost:3001/user/${email}`)
      .then(response => {
        console.log(response.data); 
        if (response.data) {
          const { name, profilePicture } = response.data;
          setName(name);
          setProfilePicture(profilePicture);
          const {doctor} = response.data.doctor;
          setDoctor(doctor);
        }
      })
      .catch(error => {
        console.error('Error fetching user data:', error);
      });
  }, [email]);

  const navigateToStaff = () => {
    navigate(`/home/employees/${email}`);
  };

  const navigateChestionare = () => {
    navigate(`/home/alegere/${email}`);
  };

  const navigateIstoric = () => {
    navigate(`/home/complete/${email}`);
  };

  const navigateSTC = () => {
    navigate(`/home/informatii/${email}`);
  };

  const navigateMessage = () => {
    navigate(`/home/mesaj/${email}`);
  };

  const handleProfilePictureChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('profilePicture', file);

      axios.post(`http://localhost:3001/uploadProfilePicture/${email}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
        .then(response => {
          console.log('Profile picture uploaded successfully', response.data);
          setProfilePicture(response.data.user.profilePicture); 
        })
        .catch(error => {
          console.error('Error uploading profile picture:', error);
        });
    }
  };


  return (
    <>
      <Header/>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
      <Container
        sx={{
          display: 'flex',
          minHeight: '100vh',
          flexDirection: 'column',
          mt: 4,
          backgroundImage: 'url(/assets/Licenta_img.jpg)', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          
        }}
      >
        <Grid container spacing={4} alignItems="center" sx={{ flexGrow: 1 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Card sx={{ width: '100%', border: '1px solid #ccc', boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)', background: '#f0f7ff' }}>
              <CardContent>
                <Stack direction="column" spacing={2} alignItems="center">
                  <Avatar
                    sx={{ width: 100, height: 100 }}
                    src={profilePicture ? `http://localhost:3001/${profilePicture}` : 'https://via.placeholder.com/100'}
                    alt="Profile Picture"
                  />
                  <TextField
                    label="Name"
                    variant="outlined"
                    fullWidth
                    value={name || ''}
                    InputProps={{
                      readOnly: true,
                    }}
                  />
                  <TextField
                    label="Email"
                    variant="outlined"
                    fullWidth
                    value={email || ''}
                    InputProps={{
                      readOnly: true,
                    }}
                  />
                  <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="profile-picture-upload"
                    type="file"
                    onChange={handleProfilePictureChange}
                  />
                  <label htmlFor="profile-picture-upload">
                    <IconButton color="primary" aria-label="upload picture" component="span">
                      <PhotoCamera />
                    </IconButton>
                  </label>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <Stack direction="column" spacing={2} alignItems="center">
              <Button variant="contained" color="primary" onClick={navigateToStaff} fullWidth>
                Alege doctor
              </Button>
              <Button variant="contained" color="primary" onClick={navigateChestionare} fullWidth>
                Vezi chestionare
              </Button>
              <Button variant="contained" color="primary" onClick={navigateIstoric} fullWidth>
                Vezi istoricul raspunsurilor
              </Button>
              <Button variant="contained" color="primary" onClick={navigateSTC} fullWidth>
                Informatii despre STC
              </Button>
              <Button variant="contained" color="primary" onClick={navigateMessage} fullWidth>
                Trimite mesaj doctorului ales
              </Button>
            </Stack>
          </Grid>
        </Grid>
     </Container>
     </Box>
      <Footer/>
    </>
  );
};

export default Utilizator;
