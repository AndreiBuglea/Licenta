import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Card, CardContent, AppBar, Toolbar, IconButton, Box, Grid } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Header from './components/Header';
import Footer from './components/Footer';

function UserDetails() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const { email, title } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/homedoc/user-details/${email}/${title}`)
      .then(response => {
        console.log("User details response:", response.data);
        setUsers(response.data.userAnswers);
        setName(response.data.name);
      })
      .catch(error => {
        console.error("Error fetching user details:", error);
        setUsers([]); 
      });
  }, [email, title]);

  const handleLogout = () => {
    navigate('/login');
  };

  const sortByDate = (ascending) => {
    const sortedUsers = [...users].sort((a, b) => ascending ? new Date(a.currentDate) - new Date(b.currentDate) : new Date(b.currentDate) - new Date(a.currentDate));
    setUsers(sortedUsers);
  };

  const sortByScore = (ascending) => {
    const sortedUsers = [...users].sort((a, b) => ascending ? a.sumScore - b.sumScore : b.sumScore - a.sumScore);
    setUsers(sortedUsers);
  };

  const exportToPdf = async (index) => {
    const input = document.getElementById(`user-details-${index}`);
    const canvas = await html2canvas(input);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'pt', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    let heightLeft = pdfHeight;
    let position = 0;

    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
    heightLeft -= pdf.internal.pageSize.getHeight();

    while (heightLeft >= 0) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pdf.internal.pageSize.getHeight();
    }

    pdf.save(`user-details-${index}.pdf`);
  };

  return (
    <>
      <Header/>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f0f4f8' }}>
        <Container sx={{ flex: 1, py: 4 }}>
          <Typography variant="h4" gutterBottom>
            Rezultatele pentru: {name}
          </Typography>
          <Button component={RouterLink} to={`/homedoc/user-details/${email}/${title}/graphics`} variant="contained" color="primary">
            Vezi grafic
          </Button>
          <Box sx={{ mt: 2, mb: 2 }}>
            <Grid container spacing={2}>
              <Grid item>
                <Button variant="contained" color="primary" onClick={() => sortByDate(true)}>
                  Sortat dupa data (Asc)
                </Button>
              </Grid>
              <Grid item>
                <Button variant="contained" color="primary" onClick={() => sortByDate(false)}>
                  Sortat dupa data (Desc)
                </Button>
              </Grid>
              <Grid item>
                <Button variant="contained" color="primary" onClick={() => sortByScore(true)}>
                  Sortat dupa scor (Asc)
                </Button>
              </Grid>
              <Grid item>
                <Button variant="contained" color="primary" onClick={() => sortByScore(false)}>
                  Sortat dupa scor (Desc)
                </Button>
              </Grid>
            </Grid>
          </Box>
          {Array.isArray(users) && users.length > 0 ? (
            users.map((user, index) => (
              <Card key={index} id={`user-details-${index}`} sx={{
                mt: 2,
                backgroundColor: '#e0f7fa',
                transition: 'transform 0.3s, box-shadow 0.3s',
                '&:hover': {
                  backgroundColor: '#b2ebf2',
                  transform: 'translateY(-5px)',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                }
              }}>
                <CardContent>
                  <Typography variant="h5" gutterBottom>
                    Scor total: {user.sumScore}
                  </Typography>
                  <Typography variant="h6" gutterBottom>
                    Nume: {user.name}
                  </Typography>
                  <Typography variant="h6" gutterBottom>
                    Rezultat: {user.diagnosis}
                  </Typography>
                  <Typography variant="h6">
                    Intrebari pentru {title} la {user.currentDate}
                  </Typography>
                  {user.q.map((question, qIndex) => (
                    <div key={qIndex}>
                      <Typography>{qIndex + 1}) Intrebare: {question}</Typography>
                      <Typography>Raspuns: {user.answers[qIndex]}</Typography>
                      <Typography>Scor: {user.score[qIndex]}</Typography>
                      <br />
                    </div>
                  ))}
                  <Button variant="contained" color="secondary" onClick={() => exportToPdf(index)}>
                    Export to PDF
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <Typography>No user details available</Typography>
          )}
        </Container>
        <Footer/>
      </Box>
    </>
  );
}

export default UserDetails;