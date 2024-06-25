import React from 'react';
import { Container, Typography, Paper, Box, Card, CardContent, CardMedia, Grid } from '@mui/material';
import Header from './components/Header';
import Footer from './components/Footer';
import carpalTunnelImage from './assets/carpal-tunnel-syndrome.jpg';

function CarpalTunnelSyndrome() {
  return (
    <>
      <Header />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
        <Container sx={{ flex: 1, py: 4 }}>
          <Paper elevation={3} sx={{ p: 3, backgroundColor: '#ffffff', borderRadius: '10px' }}>
            <Typography variant="h4" gutterBottom sx={{ color: '#1976d2' }}>
              Sindromul de Tunel Carpian
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: '10px' }}>
                  <CardMedia
                    component="img"
                    height="100%"
                    image={carpalTunnelImage}
                    alt="Carpal Tunnel Syndrome"
                    sx={{ objectFit: 'contain' }}
                  />
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card sx={{ borderRadius: '10px', backgroundColor: '#e3f2fd' }}>
                  <CardContent>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2' }}>
                      Ce este Sindromul de Tunel Carpian?
                    </Typography>
                    <Typography paragraph sx={{ color: '#424242' }}>
                      Sindromul de tunel carpian este o afecțiune care apare atunci când nervul median,
                      care trece prin tunelul carpian din încheietura mâinii, este comprimat. Acest lucru
                      poate cauza durere, amorțeală și slăbiciune în mâini și degete.
                    </Typography>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2' }}>
                      Simptome
                    </Typography>
                    <Typography paragraph sx={{ color: '#424242' }}>
                      Simptomele comune includ:
                    </Typography>
                    <ul style={{ color: '#424242' }}>
                      <li>Amorțeală sau furnicături în degete (în special în degetul mare, arătător și mijlociu)</li>
                      <li>Durere care se poate extinde către braț</li>
                      <li>Slăbiciune în mâini și tendința de a scăpa obiectele</li>
                    </ul>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2' }}>
                      Cauze
                    </Typography>
                    <Typography paragraph sx={{ color: '#424242' }}>
                      Sindromul de tunel carpian poate fi cauzat de:
                    </Typography>
                    <ul style={{ color: '#424242' }}>
                      <li>Mișcări repetitive ale mâinii și încheieturii</li>
                      <li>Traumatisme sau leziuni ale încheieturii mâinii</li>
                      <li>Condiții medicale cum ar fi artrita reumatoidă sau diabetul</li>
                    </ul>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2' }}>
                      Tratament
                    </Typography>
                    <Typography paragraph sx={{ color: '#424242' }}>
                      Tratamentul poate include:
                    </Typography>
                    <ul style={{ color: '#424242' }}>
                      <li>Odihnă și evitarea activităților care agravează simptomele</li>
                      <li>Imobilizarea încheieturii mâinii cu orteze</li>
                      <li>Medicamente antiinflamatoare</li>
                      <li>Fizioterapie</li>
                      <li>Intervenții chirurgicale în cazurile severe</li>
                    </ul>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Paper>
        </Container>
        <Footer />
      </Box>
    </>
  );
}

export default CarpalTunnelSyndrome;
