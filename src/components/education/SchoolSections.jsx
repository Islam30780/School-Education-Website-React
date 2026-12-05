import { Box, Card, Container, Paper, Stack, Typography } from "@mui/material";

import { cardGrid, originalImage, panel, schoolWidth } from "./schoolStyles";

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
      ...schoolWidth, py: 8,
    }}>
      <Stack spacing={{ xs: 8, md: 14 }}>{children}</Stack>
    </Container>
  );
}

export function PageIntro({ label, title, description, children, id }) {
  return (
    <Paper component="section" id={id} elevation={0} sx={{
      ...panel, position: "relative", overflow: "hidden", p: { xs: 4, md: 8 },
    }}>
      <Box component="img" alt="" src={originalImage("Abstract Design.svg")} sx={{
        position: "absolute", insetBlockStart: 0, insetInlineStart: 0,
        width: { xs: 112, lg: 160 }, pointerEvents: "none",
      }} />
      <Box sx={{
        position: "relative", display: "grid",
        gridTemplateColumns: { xs: "1fr", [label ? "md" : "lg"]: "repeat(2, minmax(0, 1fr))" },
        gap: { xs: 4, xl: 5 }, alignItems: "center",
      }}>
        <Stack spacing={2}>
          {label && <Label>{label}</Label>}
          <Typography variant="h1" sx={{
            fontSize: label ? { xs: 30, sm: 36, xl: 48 } : { xs: 36, md: 48 },
            fontWeight: 700, lineHeight: 1.25,
            ...(label ? {} : { mt: 4, marginInlineEnd: { lg: "100px" } }),
          }}>
            {title}
          </Typography>
        </Stack>
        <Stack spacing={3}>
          <Typography color="text.secondary" sx={{ fontSize: { xs: 14, sm: 16, xl: 18 }, lineHeight: 1.65 }}>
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
