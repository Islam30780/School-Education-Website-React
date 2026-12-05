import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "@mui/stylis-plugin-rtl";
import { prefixer } from "stylis";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import "./index.css";
import App from "./App.jsx";
import { createSchoolTheme } from "./theme/theme";

const html = document.documentElement;
const direction = html.getAttribute("dir") || (/^ar(?:-|$)/i.test(html.lang) ? "rtl" : "ltr");
html.dir = direction;

const cache = direction === "rtl"
  ? createCache({ key: "mui-rtl", stylisPlugins: [prefixer, rtlPlugin] })
  : createCache({ key: "mui" });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CacheProvider value={cache}>
        <ThemeProvider theme={createSchoolTheme(direction)} defaultMode="light" modeStorageKey="theme">
          <CssBaseline />
          <App />
        </ThemeProvider>
      </CacheProvider>
    </BrowserRouter>
  </StrictMode>,
);
