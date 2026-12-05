import { Box, Card, Container, Paper, Stack, Typography } from "@mui/material";

import { cardGrid, originalImage, panel } from "./schoolStyles";

function Label({ children }) {
  return (
    <Typography variant="body2" sx={{
      border: 2, borderColor: "divider", borderRadius: "8px", bgcolor: "background.paper",
      px: 2.5, py: 1, width: "fit-content",
    }}>
      {children}
    </Typography>
  );
}

export function SchoolPage({ children }) {
  return (
    <Container maxWidth={false} sx={{
      maxWidth: { sm: 640, md: 768, lg: 1024, xl: 1280 },
      "@media (min-width: 1536px)": { maxWidth: 1536 },
      px: { xs: 2, md: 4, lg: 5, xl: 20 }, py: { xs: 5, md: 7 },
    }}>
      <Stack spacing={{ xs: 8, md: 12 }}>{children}</Stack>
    </Container>
  );
}

export function PageIntro({ label, title, description, children, id }) {
  return (
    <Paper component="section" id={id} elevation={0} sx={{
      ...panel, position: "relative", overflow: "hidden", p: { xs: 3, md: 5, xl: 8 },
      pt: { xs: 9, md: 8, xl: 10 },
    }}>
      <Box component="img" alt="" src={originalImage("Abstract Design.svg")} sx={{
        position: "absolute", insetBlockStart: 0, insetInlineStart: 0,
        width: { xs: 100, md: 150 }, pointerEvents: "none",
      }} />
      <Box sx={{
        position: "relative", display: "grid",
        gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.1fr)" },
        gap: { xs: 3, md: 5 }, alignItems: "center",
      }}>
        <Stack spacing={2}>
          <Label>{label}</Label>
          <Typography variant="h1" sx={{ fontSize: { xs: 32, sm: 38, md: 44, xl: 48 }, lineHeight: 1.15 }}>
            {title}
          </Typography>
        </Stack>
        <Stack spacing={3}>
          <Typography color="text.secondary" sx={{ fontSize: { xs: 16, xl: 18 } }}>
            {description}
          </Typography>
          {children}
        </Stack>
      </Box>
    </Paper>
  );
}

export function SchoolSection({ id, title, label, description, children, sx }) {
  const headingId = id + "-heading";
  return (
    <Stack component="section" id={id} aria-labelledby={headingId} spacing={{ xs: 4, md: 6 }} sx={sx}>
      <Stack sx={{ alignItems: "center", textAlign: "center" }} spacing={2}>
        <Label>{label}</Label>
        <Typography id={headingId} variant="h2" sx={{ fontSize: { xs: 30, md: 38, xl: 48 }, lineHeight: 1.2 }}>
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ maxWidth: 840, fontSize: { xs: 16, xl: 18 } }}>
          {description}
        </Typography>
      </Stack>
      {children}
    </Stack>
  );
}

export function FeatureCards({ items }) {
  return (
    <Box sx={cardGrid}>
      {items.map(({ title, description, image }) => (
        <Card key={title} component="article" data-aos="fade-up" sx={{ ...panel, overflow: "visible", mt: 2, p: 3 }}>
          {image && (
            <Box sx={{
              display: "grid", placeItems: "center", width: 48, height: 48, mb: 2,
              mt: -5.5, border: 2, borderColor: "divider", borderRadius: "8px", bgcolor: "primary.main",
            }}>
              <Box component="img" src={originalImage(image.file)} alt="" sx={{ width: 25, height: 25 }} />
            </Box>
          )}
          <Typography variant="h3" sx={{ fontSize: 20, mb: 1.5 }}>{title}</Typography>
          <Typography color="text.secondary">{description}</Typography>
        </Card>
      ))}
    </Box>
  );
}

export function PhotoCard({ title, description, image }) {
  return (
    <Card component="article" sx={{ ...panel, height: "100%", p: { xs: 2, sm: 2.5 }, textAlign: "center" }}>
      <Box component="img" src={originalImage(image.file)} alt={image.alt} loading="lazy" sx={{
        aspectRatio: "3 / 2", width: "100%", objectFit: "cover",
        border: 2, borderColor: "divider", borderRadius: "8px", mb: 2.5,
      }} />
      <Typography variant="h3" sx={{ fontSize: { xs: 21, lg: 24 }, mb: 1 }}>{title}</Typography>
      <Typography color="text.secondary">{description}</Typography>
    </Card>
  );
}
