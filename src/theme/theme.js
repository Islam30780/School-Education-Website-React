import { createTheme } from "@mui/material/styles";

export const headingFont = 'Raleway, "Noto Sans Arabic", Arial, sans-serif';
const bodyFont = 'Outfit, "Noto Sans Arabic", Arial, sans-serif';

export function createSchoolTheme(direction) {
  return createTheme({
    direction,
    cssVariables: { colorSchemeSelector: "class" },
    colorSchemes: {
      light: {
        palette: {
          primary: { main: "#ff8f5a", contrastText: "#262626" },
          secondary: { main: "#ffddc7", contrastText: "#262626" },
          background: { default: "#f7f3ee", paper: "#ffffff", soft: "#fff5ef" },
          text: { primary: "#262626", secondary: "#4b5563" },
          divider: "#262626",
        },
      },
      dark: {
        palette: {
          primary: { main: "#ff9b6a", contrastText: "#262626" },
          secondary: { main: "#5a3828", contrastText: "#f5f5f5" },
          background: { default: "#151515", paper: "#202020", soft: "#2a2421" },
          text: { primary: "#f5f5f5", secondary: "#c7c7c7" },
          divider: "#f5f5f5",
        },
      },
    },
    breakpoints: { values: { xs: 0, sm: 640, md: 768, lg: 1024, xl: 1280 } },
    typography: {
      fontFamily: bodyFont,
      h1: { fontFamily: headingFont, fontWeight: 800 },
      h2: { fontFamily: headingFont, fontWeight: 800 },
      h3: { fontFamily: headingFont, fontWeight: 700 },
    },
    shape: { borderRadius: 12 },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
      },
      MuiCard: { defaultProps: { elevation: 0 } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    },
  });
}
