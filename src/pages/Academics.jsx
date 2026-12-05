import { useState } from "react";
import { Box, Paper, Stack, Tab, Tabs, Typography, useMediaQuery } from "@mui/material";
import { SchoolCarousel } from "../components/education/SchoolCarousel";
import { FeatureCards, PageIntro, PhotoCard, SchoolPage, SchoolSection } from "../components/education/SchoolSections";
import { originalImage, panel } from "../components/education/schoolStyles";
import { academicsOverview, specialFeatures, features, learning, subjects, gallery, rooms } from "../data/subject";

const subjectBreakpoints = { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } };

function RoomCard({ room }) {
  return (
    <Paper component="article" elevation={0} sx={{ ...panel, p: { xs: 2, md: 3 } }}>
      <Box sx={{
        display: "grid", gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "repeat(4, minmax(0, 1fr))" },
        gap: { xs: 1, md: 2 },
      }}>
        {room.images.map((image) => (
          <Box key={image.file} component="img" loading="lazy" src={originalImage(image.file)} alt={image.alt} sx={{
            width: "100%", aspectRatio: "1.45", objectFit: "cover",
            border: 2, borderColor: "divider", borderRadius: "8px",
          }} />
        ))}
      </Box>
      <Typography variant="h3" sx={{ mt: 2.5, mb: 1.5, fontSize: { xs: 23, md: 30 } }}>{room.title}</Typography>
      <Typography color="text.secondary">{room.description}</Typography>
    </Paper>
  );
}

function RoomsGallery() {
  const [selection, setSelection] = useState(0);
  const desktop = useMediaQuery((theme) => theme.breakpoints.up("lg"));

  return (
    <SchoolSection {...gallery} id="gallery">
      <Tabs
        value={selection}
        onChange={(_, value) => setSelection(value)}
        aria-label="Room categories"
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        sx={{
          alignSelf: "center", maxWidth: "100%",
          "& .MuiTab-root": { textTransform: "none", fontWeight: 600, color: "text.secondary" },
          "& .MuiTab-root.Mui-selected": { color: "text.primary", bgcolor: "secondary.main" },
        }}
      >
        {["All", ...rooms.map(({ title }) => title)].map((title, index) => (
          <Tab key={title} label={title} id={"room-tab-" + index} aria-controls="room-gallery-panel" />
        ))}
      </Tabs>
      <Box id="room-gallery-panel" role="tabpanel" aria-labelledby={"room-tab-" + selection} sx={{ minWidth: 0 }}>
        {selection > 0 ? <RoomCard room={rooms[selection - 1]} /> : desktop ? (
          <Stack spacing={4}>{rooms.map((room) => <RoomCard key={room.title} room={room} />)}</Stack>
        ) : (
          <SchoolCarousel label="Rooms gallery" items={rooms} renderItem={(room) => <RoomCard room={room} />} />
        )}
      </Box>
    </SchoolSection>
  );
}

export function Academics() {
  return (
    <SchoolPage>
      <PageIntro {...academicsOverview} />
      <SchoolSection {...specialFeatures} id="special-features"><FeatureCards items={features} /></SchoolSection>
      <SchoolSection {...learning} id="subjects">
        <SchoolCarousel label="Subjects" items={subjects} breakpoints={subjectBreakpoints} renderItem={(item) => <PhotoCard {...item} />} />
      </SchoolSection>
      <RoomsGallery />
    </SchoolPage>
  );
}
