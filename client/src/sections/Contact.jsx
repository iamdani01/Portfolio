import { Box, Typography, Grid, Card, CardContent, Link } from "@mui/material";

export default function Contact() {
  return (
    <Box id="contact" sx={{ py: 6 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Contact Me
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, sm: 4 }}>
          <Card sx={{ backgroundColor: "#151515", color: "white", border: "1px solid #2a2a2a" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>GitHub</Typography>
              <Link
                href="https://github.com/iamdani01"
                target="_blank"
                rel="noreferrer"
                underline="hover"
                color="#90caf9"
              >
                github.com/iamdani01
              </Link>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card sx={{ backgroundColor: "#151515", color: "white", border: "1px solid #2a2a2a" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>LinkedIn</Typography>
              <Link
                href="https://www.linkedin.com/in/daniel-valdes-b682a0267/"
                target="_blank"
                rel="noreferrer"
                underline="hover"
                color="#90caf9"
              >
                View Profile
              </Link>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, sm: 4 }}>
          <Card sx={{ backgroundColor: "#151515", color: "white", border: "1px solid #2a2a2a" }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>Email</Typography>
              <Link
                href="mailto:danielarmandovs@gmail.com"
                underline="hover"
                color="#90caf9"
              >
                danielarmandovs@gmail.com
              </Link>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}