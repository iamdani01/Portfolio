import { Box, Typography } from "@mui/material";

export default function Hero() {
  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h3" fontWeight="bold">
        Daniel Valdes
      </Typography>

      <Typography sx={{ mt: 2, color: "gray" }}>
        Full Stack Developer | MERN | React | Node.js
      </Typography>

      <Typography sx={{ mt: 2, color: "gray" }}>
        I build clean, scalable web applications using modern technologies and AI-assisted development workflows.
      </Typography>
    </Box>
  );
}