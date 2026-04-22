import { Box, Typography, Card, CardContent } from "@mui/material";

export default function Projects() {
  return (
    <Box
      id="projects"
      sx={{
        py: 6,
        borderTop: "1px solid #2a2a2a",
        borderBottom: "1px solid #2a2a2a",
      }}
    >
      <Typography variant="h4" sx={{ mb: 3 }}>
        Projects
      </Typography>

      <Card sx={{ backgroundColor: "#151515", color: "white", border: "1px solid #2a2a2a" }}>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 2 }}>
            Coming soon
          </Typography>

          <Typography sx={{ color: "grey.400", lineHeight: 1.8 }}>
            New projects will be added here soon.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}