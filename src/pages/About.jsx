import { Box, Container, Stack } from "@mui/material";

import { ABOUT_COLORS } from "../components/about/aboutData";
import { AboutOverview } from "../components/about/AboutOverview";
import { AwardsSection } from "../components/about/AwardsSection";
import { HistorySection } from "../components/about/HistorySection";
import { TeamSection } from "../components/about/TeamSection";
import { AboutMissionVision } from "../components/about/MissionVisionSection";
export function About() {
  return (
    <Box
      component="article"
      sx={{
        bgcolor: ABOUT_COLORS.page,
        color: ABOUT_COLORS.ink,
        py: { xs: 3, md: 6 },
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          maxWidth: 1596,
          px: { xs: 2, sm: 3, md: 4, lg: 5, xl: 8 },
          mx: "auto",
        }}
      >
        <Stack spacing={{ xs: 7, md: 12.5 }}>
          <AboutOverview />
          <div id="mission-vision"><AboutMissionVision /></div>
          <div id="awards"><AwardsSection /></div>
          <div id="history"><HistorySection /></div>
          <div id="team"><TeamSection /></div>
          
        </Stack>
      </Container>
    </Box>
  );
}