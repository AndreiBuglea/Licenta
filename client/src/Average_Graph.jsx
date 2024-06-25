import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import Chart from 'react-apexcharts';
import { Typography, Container, Paper, AppBar, Toolbar, IconButton, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import Header from './components/Header';
import Footer from './components/Footer';

function Average_Graph() {
  const { title } = useParams();
  const [data, setData] = useState({ categories: [], scores: [] });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/homedoc/average-score/${title}`)
    .then(response => {
        const newData = response.data.map(item => ({
          x: item._id, 
          y: item.averageScore
        }));
        setData({
          categories: newData.map(item => item.x),
          scores: newData.map(item => item.y)
        });
      })
      .catch(error => {
        console.error("Error fetching average scores:", error);
        setData({ categories: [], scores: [] }); 
      });
  }, [title]);
  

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
    name: 'Average Score',
    data: data.scores
  }];

  

  return (
    <>
      <Header/>
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#e0f7fa' }}>
      <Container sx={{ flex: 1, py: 4 }}>
          <Paper elevation={3} sx={{ p: 2, mb: 2 }}>
            <Typography variant="h5" gutterBottom>
              Scorul mediu in reprezentare grafica pentru toti utilizatorii care au completet formularul {title}
            </Typography>
            <Chart options={options} series={series} type="bar" height={320} />
          </Paper>
        </Container>
        <Footer/>
      </Box>
    </>
  );
}

export default Average_Graph;
