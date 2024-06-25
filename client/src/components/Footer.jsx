import React, { useState, useEffect } from 'react';
import { Button, Container, Stack, Card, CardContent, Avatar, TextField, IconButton, Grid, AppBar, Toolbar, Typography, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate, useParams } from 'react-router-dom';



function Footer(){
  return (
    <Box
      component="footer"
      sx={{
        py: 2,
        backgroundColor: '#333333', 
        color: '#ffffff', 
        textAlign: 'center',
        mt: 'auto',
      }}
    >
      <Typography variant="body2">
        © {new Date().getFullYear()} STC. Toate drepturile rezervate.
        <br />
        Telefon: 123-456-7890 | Email: contact@stc.com
      </Typography>
    </Box>
  );
}
export default Footer;