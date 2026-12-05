import { Box, Container, Stack } from "@mui/material";

import { schoolWidth } from "../components/education/schoolStyles";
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
        py: 8,
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          ...schoolWidth,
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