import { Button, Stack, Typography } from "@mui/material";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { Home } from "../pages/Home";
import { About } from "../pages/About";
import { Academics } from "../pages/Academics";
import { Admissions } from "../pages/Admissions";
import { StudentLife } from "../pages/StudentLife";
import { Contact } from "../pages/Contact";

const legacyPaths = {
  "/index.html": "/",
  "/About_Page.html": "/about",
  "/Academics Page.html": "/academics",
  "/Admission_page.html": "/admissions",
  "/Student Life Page.html": "/student-life",
  "/contact_us.html": "/contact",
};

export default function AppRoutes() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/student-life" element={<StudentLife />} />
        <Route path="/contact" element={<Contact />} />
        {Object.entries(legacyPaths).map(([from, to]) => (
          <Route key={from} path={from} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={
          <Stack spacing={2} sx={{ alignItems: "center", py: 8, px: 2 }}>
            <Typography variant="h1" sx={{ fontSize: 34 }}>Page unavailable</Typography>
            <Button component={Link} to="/" variant="contained">Return home</Button>
          </Stack>
        } />
      </Routes>
    </MainLayout>
  );
}
