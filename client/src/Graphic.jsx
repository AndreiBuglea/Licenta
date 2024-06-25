import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Chart from 'react-apexcharts';
import { Typography, Container, Paper, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Header from './components/Header';
import Footer from './components/Footer';

function Graphic() {
  const { email, title } = useParams();
  const [data, setData] = useState({ categories: [], scores: [] });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/homedoc/user-details/${email}/${title}/graphics`)
      .then(response => {
        const newData = response.data.map(item => ({
          x: item.currentDate,
          y: item.sumScore
        }));
        setData({
          categories: newData.map(item => item.x),
          scores: newData.map(item => item.y)
        });
      })
      .catch(error => {
        console.error("Error fetching user details:", error);
        setData({ categories: [], scores: [] }); 
      });
  }, [email, title]);

  const options = {
    chart: {
      id: 'apexchart-example',
      toolbar: {
        show: false 
      }
    },
    xaxis: {
      categories: data.categories
    },
    dataLabels: {
      enabled: false 
    },
    plotOptions: {
      bar: {
        horizontal: false 
      }
    }
  };

  const series = [{
    name: 'Score',
    data: data.scores
  }];


  return (
    <>
      <Header/>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
        <Container sx={{ flex: 1, py: 4 }}>
          <Paper elevation={3} sx={{ p: 2, mb: 2 }}>
            <Typography variant="h5" gutterBottom>
              Reprezentare grafica pentru chestionarul {title}
            </Typography>
            <Typography variant="subtitle1" gutterBottom>
              Email utilizator: {email}
            </Typography>
            <Chart options={options} series={series} type="bar" height={320} />
          </Paper>
        </Container>
        <Footer/>
      </Box>
    </>
  );
}

export default Graphic;
