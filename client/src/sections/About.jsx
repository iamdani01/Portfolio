import { Box, Typography, Grid, Card, CardContent, CardMedia } from "@mui/material";

const aboutCards = [
  {
    title: "Coding",
    image: "/images/coding.jpg",
    description:
      "I enjoy building applications and constantly improving the way I write and organize code.",
  },
  {
    title: "Football",
    image: "/images/real.jpeg",
    description:
      "Football is one of my biggest interests outside of tech and has always been a huge part of my life.",
  },
  {
    title: "Creativity",
    image: "/images/creativity.jpeg",
    description:
      "I also enjoy visual creativity, especially street photography and thoughtful UI design.",
  },
];

export default function About() {
  return (
    <Box
      id="about"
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
        About Me
      </Typography>

      <Typography
        sx={{
          color: "grey.400",
          lineHeight: 1.9,
          width: "100%",
          maxWidth: "none",
          mb: 5,
          fontSize: { xs: "1rem", md: "1.08rem" },
          textAlign: { xs: "center", md: "left" },
        }}
      >
        Hello! My name is Daniel. Not too long ago, I was pursuing a psychology degree at
        Palm Beach State College, but along the way I became deeply interested in software
        development. That shift pushed me into learning full-stack development while balancing
        classes, work, and self-study. Since then, I’ve built strong skills across multiple
        technologies. Outside of programming, I’m passionate about football (soccer) and
        street photography.
      </Typography>

      <Grid container spacing={3}>
        {aboutCards.map((item) => (
          <Grid size={{ xs: 12, md: 4 }} key={item.title}>
            <Card
              sx={{
                backgroundColor: "#151515",
                color: "white",
                height: "100%",
                border: "1px solid #2a2a2a",
                borderRadius: 3,
                overflow: "hidden",
                transition: "all 0.25s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  borderColor: "rgba(255,255,255,0.16)",
                },
              }}
            >
              <CardMedia
                component="img"
                image={item.image}
                alt={item.title}
                sx={{
                  height: 240,
                  objectFit: "cover",
                }}
              />

              <CardContent sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="h6">{item.title}</Typography>

                <Typography
                  sx={{
                    color: "grey.400",
                    lineHeight: 1.7,
                  }}
                >
                  {item.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}