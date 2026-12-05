import { useState } from "react";
import {
  AppBar, Box, Button, Collapse, IconButton, List, ListItem, ListItemButton,
  Toolbar, Typography,
} from "@mui/material";
import { useColorScheme } from "@mui/material/styles";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/icons/school-logo.png";

const navItems = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Academics", "/academics"],
  ["Admissions", "/admissions"],
  ["Student Life", "/student-life"],
  ["Contact", "/contact"],
];

function ThemeButton({ sx }) {
  const { mode, setMode } = useColorScheme();

  return (
    <Button
      onClick={() => setMode(mode === "dark" ? "light" : "dark")}
      aria-pressed={mode === "dark"}
      aria-label="Dark theme"
      sx={{
        bgcolor: "background.soft", color: "text.primary", border: 2,
        borderColor: "divider", "&:hover": { bgcolor: "secondary.main" }, ...sx,
      }}
    >
      Theme
    </Button>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <Box component="header" sx={{ maxWidth: 1440, mx: "auto", px: { xs: 2, md: 4, lg: 6 }, py: 2.5 }}>
      <Button
        component={Link}
        to="/admissions"
        fullWidth
        sx={{
          py: 2, mb: 2, textAlign: "center", bgcolor: "background.soft", color: "text.primary",
          fontSize: { xs: 14, sm: 18, md: 20 }, fontWeight: 500, lineHeight: 1.4, border: 2, borderColor: "divider",
          borderRadius: "14px", boxShadow: "4px 4px #262626",
          "&:hover": { bgcolor: "secondary.main" },
        }}
      >
        Admission is Open, Grab your seat now
      </Button>
      <AppBar position="static" elevation={0} sx={{
        bgcolor: "background.paper", color: "text.primary", border: 2, borderColor: "divider",
        borderRadius: "18px", boxShadow: "6px 6px #262626", overflow: "hidden",
      }}>
        <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
          <Box component={Link} to="/" onClick={() => setMobileOpen(false)} sx={{
            display: "flex", alignItems: "center", gap: 1.5, alignSelf: "stretch",
            px: { xs: 3, lg: 2, xl: 3 }, py: 2.5, minHeight: 84, bgcolor: "primary.main",
            color: "primary.contrastText", borderInlineEnd: { lg: "2px solid" },
            borderColor: "divider",
          }}>
            <Box sx={{ width: 44, display: "grid", placeItems: "center" }}>
              <Box component="img" src={logo} alt="" sx={{ width: 30 }} />
            </Box>
            <Typography sx={{ fontWeight: 800, fontSize: { xs: 20, lg: 18, xl: 20 } }}>
              Little Learners
            </Typography>
          </Box>
          <Box component="nav" aria-label="Main navigation" sx={{
            display: { xs: "none", lg: "flex" }, alignItems: "stretch",
          }}>
            {navItems.map(([label, path]) => (
              <Button key={path} component={NavLink} to={path} end sx={{
                borderInlineStart: "2px solid", borderColor: "divider", borderRadius: 0,
                px: { lg: 1.35, xl: 3 }, py: 2, fontSize: { lg: 16, xl: 18 },
                fontWeight: 500, color: path === "/contact" ? "primary.contrastText" : "text.primary",
                bgcolor: path === "/contact" ? "primary.main" : "transparent",
                "&:hover": { bgcolor: "secondary.main", color: "text.primary" },
              }}>
                {label}
              </Button>
            ))}
            <ThemeButton sx={{ mx: 1.5, my: 0.75, px: { lg: 1.5, xl: 2.5 } }} />
          </Box>
          <IconButton
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            sx={{ display: { lg: "none" }, mx: 1.5, color: "text.primary" }}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </Toolbar>
        <Collapse in={mobileOpen} sx={{ display: { lg: "none" } }}>
          <List id="mobile-navigation" component="nav" aria-label="Mobile navigation" disablePadding sx={{
            borderTop: 2, borderColor: "divider",
          }}>
            {navItems.map(([label, path]) => (
              <ListItem key={path} disablePadding>
                <ListItemButton component={NavLink} to={path} end onClick={() => setMobileOpen(false)} sx={{
                  px: 3, py: 1.5, borderBottom: 1, borderColor: "divider",
                  "&[aria-current=page]": { bgcolor: "background.soft" },
                }}>
                  {label}
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem><ThemeButton sx={{ width: "100%" }} /></ListItem>
          </List>
        </Collapse>
      </AppBar>
    </Box>
  );
}
