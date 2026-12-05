import { useEffect, useLayoutEffect } from "react";
import { Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";

let animationsInitialized = false;
const titles = {
  "/about": "About Us",
  "/academics": "Academics",
  "/admissions": "Admissions",
  "/student-life": "Student Life",
  "/contact": "Contact Us",
};

export default function MainLayout({ children }) {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView({ block: "start", behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  useEffect(() => {
    document.title = titles[pathname] ? titles[pathname] + " | Little Learners" : "Little Learners";
    if (!animationsInitialized) {
      AOS.init({ duration: 700, easing: "ease-out", once: true, offset: 0 });
      animationsInitialized = true;
    }
    AOS.refreshHard();
  }, [pathname]);

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Navbar />
      <Box component="main" sx={{ overflowX: "clip" }}>{children}</Box>
      <Box sx={{ maxWidth: 1536, mx: "auto", px: { xs: 2, md: 4, lg: 6 }, pb: 3 }}>
        <Footer />
      </Box>
    </Box>
  );
}
