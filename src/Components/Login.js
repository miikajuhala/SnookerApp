import React from "react";
import { Box, Button, Paper, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <Box sx={{ padding: 3, textAlign: "center" }}>
      <Paper style={{ padding: 40, margin: 10, border: "1px solid black" }}>
        <Typography variant="h5" component="h1" gutterBottom>
          No login required
        </Typography>
        <Typography gutterBottom>
          Games are saved locally on this device.
        </Typography>
        <Button variant="contained" onClick={() => navigate("/")}>
          Back to menu
        </Button>
      </Paper>
    </Box>
  );
}
