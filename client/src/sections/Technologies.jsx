import { Box, Typography, Grid, Card, CardContent, CardMedia } from "@mui/material";

const techStack = [
  { name: "Python", image: "/images/tech/python.png" },
  { name: "JavaScript", image: "/images/tech/javascript.png" },
  { name: "HTML", image: "/images/tech/html.png" },
  { name: "CSS", image: "/images/tech/css.png" },
  { name: "MySQL", image: "/images/tech/sql.png" },
  { name: "Flask", image: "/images/tech/flask.png" },
  { name: "Express", image: "/images/tech/express.png" },
  { name: "React", image: "/images/tech/react.png" },
  { name: "Node.js", image: "/images/tech/nodejs.png" },
  { name: "Java", image: "/images/tech/java.png" },
  { name: ".NET", image: "/images/tech/dotnet.png" },
  { name: "VB", image: "/images/tech/vb.png" },
  { name: "Material UI", image: "/images/tech/mui.png" },
  { name: "Bootstrap", image: "/images/tech/bootstrap.png" },
  { name: "DevExpress", image: "/images/tech/devexpress.png" },
  { name: "jQuery", image: "/images/tech/jquery.png" },
];

export default function Technologies() {
  return (
    <Box
      id="technologies"
      sx={{
        py: { xs: 6, md: 8 },
        borderTop: "1px solid #2a2a2a",
        width: "100%",
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 3,
          textAlign: "center",
        }}
      >
        Technologies
      </Typography>

      <Typography
        sx={{
          color: "grey.400",
          mb: 4,
          textAlign: "center",
        }}
      >
        Tools and technologies I’ve worked with.
      </Typography>

      <Grid container spacing={2}>
        {techStack.map((tech) => (
          <Grid size={{ xs: 6, sm: 4, md: 3 }} key={tech.name}>
            <Card
              sx={{
                backgroundColor: "#151515",
                color: "white",
                border: "1px solid #2a2a2a",
                borderRadius: 3,
                height: "100%",
                overflow: "hidden",
                textAlign: "center",
                transition: "all 0.25s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  borderColor: "rgba(255,255,255,0.16)",
                },
              }}
            >
              <CardMedia
                component="img"
                image={tech.image}
                alt={tech.name}
                sx={{
                    height: 120,
                    objectFit: "contain",
                    p: 2,
                    backgroundColor: "#e5e5e5", 
                    borderBottom: "1px solid #2a2a2a",
                }}
                />

              <CardContent>
                <Typography>{tech.name}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}