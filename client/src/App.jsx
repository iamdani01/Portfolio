import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Stack,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

import About from "./sections/About";
import Technologies from "./sections/Technologies";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Technologies", href: "#technologies" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const navButtonStyles = {
  textTransform: "none",
  fontWeight: 500,
  color: "rgba(255,255,255,0.9)",
  borderRadius: "999px",
  px: 1.75,
  py: 0.7,
  transition: "all 0.25s ease",
  "&:hover": {
    backgroundColor: "rgba(255,255,255,0.08)",
    transform: "translateY(-1px)",
  },
};

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleDrawer = (open) => () => {
    setMobileOpen(open);
  };

  return (
    <Box
      sx={{
        backgroundColor: "#0a0a0a",
        color: "white",
        minHeight: "100dvh",
        width: "100%",
        overflowX: "hidden",
      }}
    >
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: "rgba(10, 10, 10, 0.58)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "none",
        }}
      >
        <Toolbar
          sx={{
            minHeight: { xs: "64px", md: "74px" },
            display: "flex",
            justifyContent: "space-between",
            px: { xs: 2, sm: 3, md: 5 },
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: { xs: "1rem", md: "1.1rem" },
            }}
          >
            Daniel Valdes
          </Typography>

          <Box sx={{ display: { xs: "none", md: "flex" } }}>
            <Stack direction="row" spacing={1.2}>
              {navLinks.map((link) => (
                <Button key={link.label} href={link.href} sx={navButtonStyles}>
                  {link.label}
                </Button>
              ))}
            </Stack>
          </Box>

          <IconButton
            onClick={toggleDrawer(true)}
            sx={{
              display: { xs: "flex", md: "none" },
              color: "white",
            }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            backgroundColor: "#111",
            color: "white",
            width: 260,
            borderLeft: "1px solid rgba(255,255,255,0.08)",
          },
        }}
      >
        <List sx={{ pt: 2 }}>
          {navLinks.map((link) => (
            <ListItem key={link.label} disablePadding>
              <ListItemButton
                component="a"
                href={link.href}
                onClick={toggleDrawer(false)}
                sx={{
                  py: 1.4,
                  px: 2.5,
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Box
        sx={{
          minHeight: "100dvh",
          width: "100%",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "url('/images/Cuba.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.52) 40%, rgba(10,10,10,0.94) 100%)",
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            width: "100%",
            maxWidth: "1240px",
            px: { xs: 2.5, sm: 4, md: 6 },
            pt: { xs: 9, md: 6 },
            textAlign: "center",
            boxSizing: "border-box",
          }}
        >
          <Typography
            sx={{
              color: "rgba(255,255,255,0.74)",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              mb: 2,
              fontSize: { xs: "0.78rem", md: "0.95rem" },
              fontWeight: 500,
            }}
          >
            Full Stack Developer
          </Typography>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.7rem", sm: "4rem", md: "6.2rem", lg: "7rem" },
              fontWeight: 800,
              letterSpacing: "-0.05em",
              lineHeight: { xs: 1.02, md: 0.95 },
              mb: 2.5,
              textShadow: "0 10px 40px rgba(0,0,0,0.35)",
            }}
          >
            Daniel Valdes
          </Typography>

          <Typography
            sx={{
              maxWidth: "760px",
              mx: "auto",
              color: "rgba(255,255,255,0.84)",
              fontSize: { xs: "1rem", sm: "1.08rem", md: "1.22rem" },
              lineHeight: 1.85,
              mb: 4.5,
            }}
          >
            Building modern web applications with clean interfaces, scalable backend
            logic, and thoughtful developer workflows.
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              width: "100%",
            }}
          >
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{
                alignItems: "center",
                width: "fit-content",
              }}
            >
              <Button
                href="#projects"
                variant="contained"
                sx={{
                  width: { xs: "100%", sm: 210 },
                  maxWidth: 290,
                  backgroundColor: "white",
                  color: "#0b0b0b",
                  px: 4,
                  py: 1.35,
                  borderRadius: "999px",
                  textTransform: "none",
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  boxShadow: "0 12px 30px rgba(0,0,0,0.22)",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    backgroundColor: "#ececec",
                    boxShadow: "0 18px 36px rgba(0,0,0,0.28)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                View Projects
              </Button>

              <Button
                href="#contact"
                variant="outlined"
                sx={{
                  width: { xs: "100%", sm: 210 },
                  maxWidth: 290,
                  px: 4,
                  py: 1.35,
                  borderRadius: "999px",
                  textTransform: "none",
                  fontWeight: 600,
                  color: "white",
                  borderColor: "rgba(255,255,255,0.42)",
                  backgroundColor: "rgba(255,255,255,0.02)",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    borderColor: "white",
                    backgroundColor: "rgba(255,255,255,0.07)",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Contact Me
              </Button>
            </Stack>
          </Box>
        </Box>

        <Box
          sx={{
            position: "absolute",
            bottom: 25,
            left: "50%",
            transform: "translateX(-50%)",
            textAlign: "center",
            color: "rgba(255,255,255,0.7)",
            display: { xs: "none", sm: "block" },
          }}
        >
          <Typography
            sx={{
              fontSize: "0.78rem",
              letterSpacing: "0.14em",
              fontWeight: 500,
            }}
          >
            SCROLL
          </Typography>
          <Box
            sx={{
              width: "1px",
              height: "44px",
              mt: 0.6,
              mx: "auto",
              background:
                "linear-gradient(to bottom, rgba(255,255,255,0.95), rgba(255,255,255,0))",
            }}
          />
        </Box>
      </Box>

      <Box
        sx={{
          width: "100%",
          py: { xs: 5, md: 10 },
          background: "linear-gradient(to bottom, #0b0b0b 0%, #0d0d0d 100%)",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "1440px",
            mx: "auto",
            px: { xs: 2, sm: 3, md: 6, lg: 8 },
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: { xs: 3, md: 5 },
          }}
        >
          <About />
          <Technologies />
          <Projects />
          <Contact />
        </Box>
      </Box>
    </Box>
  );
}