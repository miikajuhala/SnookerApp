import React from 'react';
import { Box, Paper, Button } from '@mui/material';
import loginImg from './login.jpg'

export default function Login(props) {

  return (
    <Box sx={{ padding: 3, textAlign: 'center' }}>
      <Paper style={{ padding: 40, margin: 10, border: "1px solid black" }}>
        <h2>No login required</h2>
        <p>This app uses local storage to save your games.</p>
        <p>All data is stored on your device.</p>
        <Button variant="contained" onClick={() => props.setLogged(true)}>
          Continue to App
        </Button>
      </Paper>
    </Box>
  );
}
