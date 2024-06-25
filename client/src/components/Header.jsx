import React, { useState, useEffect } from 'react';
import { Button, Container, Stack, Card, CardContent, Avatar, TextField, IconButton, Grid, AppBar, Toolbar, Typography, Box } from '@mui/material';
import LogoutIcon from '@mui/icons-material/Logout';
import { useNavigate, useParams } from 'react-router-dom';


function Header(){
    const navigate = useNavigate();


    const handleLogout = () => {
        navigate('/login');
      };

    return(
        <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            STC - Sindrom de Tunel Carpian
          </Typography>
          <IconButton color="inherit" onClick={handleLogout}>
            <LogoutIcon />
          </IconButton>
        </Toolbar>
        </AppBar>
    );
}
export default Header;



