import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link as RouterLink, useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Card, CardContent, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import Header from './components/Header';
import Footer from './components/Footer';

function Rezultat() {
  const [latestUser, setLatestUser] = useState(null);
  const [name, setName] = useState('');
  const [average, setAverage] = useState();
  const { email, title } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/homedoc/user-response/${email}/${title}`)
      .then(response => {
        console.log("User details response:", response.data);
        setLatestUser(response.data.latestUser); 
        setName(response.data.name);
        setAverage(response.data.average);

        if (response.data.average !== undefined) {
          axios.put(`http://localhost:3001/homedoc/update-average/${email}/${title}`, { average: response.data.average })
            .then(res => {
              console.log("Average score updated:", res.data);
            })
            .catch(err => {
              console.error("Error updating average score:", err);
            });
        }
      })
      .catch(error => {
        console.error("Error fetching user details:", error);
        setLatestUser(null); 
      });
  }, [email, title]);

  

  const exportToPdf = async () => {
    if (!latestUser) return;
    const input = document.getElementById('user-details');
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

    pdf.save(`user-details.pdf`);
  };

  return (
    <>
      <Header/>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#f0f4f8' }}>
        <Container sx={{ flex: 1, py: 4 }}>
          <Typography variant="h4" gutterBottom>
            Rezultat pentru: {name}
          </Typography>
          <Button component={RouterLink} to={`/homedoc/user-details/${email}/${title}/graphics`} variant="contained" color="primary">
            Vezi grafic
          </Button>
          {latestUser ? (
            <Card id="user-details" sx={{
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
                  Scor total: {latestUser.sumScore}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Nume: {latestUser.name}
                </Typography>
                <Typography variant="h6" gutterBottom>
                  Rezultat: {latestUser.diagnosis}
                </Typography>
                <Typography variant="h6">
                  Intrebari pentru {title} la {latestUser.currentDate}
                </Typography>
                {latestUser.q.map((question, qIndex) => (
                  <div key={qIndex}>
                    <Typography>{qIndex + 1}) Question: {question}</Typography>
                    <Typography>Answer: {latestUser.answers[qIndex]}</Typography>
                    <Typography>Score: {latestUser.score[qIndex]}</Typography>
                    <br />
                  </div>
                ))}
                <Button variant="contained" color="secondary" onClick={exportToPdf}>
                  Export to PDF
                </Button>
              </CardContent>
            </Card>
          ) : (
            <Typography>Detalii indisponibile</Typography>
          )}
        </Container>
        <Footer/>
      </Box>
    </>
  );
}

export default Rezultat;
