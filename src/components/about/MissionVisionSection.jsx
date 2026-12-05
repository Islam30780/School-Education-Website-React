import { Box, Card, Stack, Typography } from "@mui/material";
import MissionIcon from "../../assets/icons/mission.svg";
import VisionIcon from "../../assets/icons/vision.svg";

const missionVisionItems = [
  {
    title: "Mission",
    icon: MissionIcon,
    description:
      "At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey.",
    animation: "fade-right",
  },
  {
    title: "Vision",
    icon: VisionIcon,
    description:
      "Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity.",
    animation: "fade-left",
  },
];

export function AboutMissionVision() {
  return (
    <Box
      component="section"
    >
      {/* Section Heading */}
      <Stack
        spacing={2}
        sx={{ alignItems: "center", textAlign: "center", mb: { xs: 4, md: 6 } }}
      >
        <Box
          sx={{
            bgcolor: "background.paper",
            border: "2px solid var(--mui-palette-divider)",
            borderRadius: "8px",
            px: 2.5,
            py: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "Outfit, Noto Sans Arabic, Arial, sans-serif",
              fontSize: 15,
              fontWeight: 500,
              color: "text.primary",
            }}
          >
            Mission & Visions
          </Typography>
        </Box>

        <Typography
          component="h2"
          sx={{
            fontFamily: "Raleway, Noto Sans Arabic, Arial, sans-serif",
            fontSize: { xs: 28, sm: 36, md: 44 },
            fontWeight: 800,
            lineHeight: 1.2,
            color: "text.primary",
          }}
        >
          Our Mission & Visions
        </Typography>

        <Typography
          sx={{
            maxWidth: 750,
            fontFamily: "Outfit, Noto Sans Arabic, Arial, sans-serif",
            fontSize: { xs: 15, md: 17 },
            lineHeight: 1.7,
            color: "text.secondary",
          }}
        >
          We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth.
        </Typography>
      </Stack>

      {/* Mission & Vision Cards */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
          },
          gap: { xs: 3, md: 4 },
        }}
      >
        {missionVisionItems.map((item) => (
          <Card
            key={item.title}
            data-aos={item.animation}
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              bgcolor: "background.paper",
              border: "2px solid var(--mui-palette-divider)",
              borderRadius: "12px",
              boxShadow: "6px 6px 0px 2px #1E1E1E",
              overflow: "visible",
              transition: "transform 0.25s ease",
              "&:hover": {
                transform: "translateY(-5px)",
              },
            }}
          >
            <Stack spacing={3}>
              {/* Icon */}
              <Box
                sx={{
                  width: 72,
                  height: 72,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "secondary.main",
                  border: "2px solid var(--mui-palette-divider)",
                  borderRadius: "10px",
                }}
              >
                <Box
                  component="img"
                  src={item.icon}
                  alt=""
                  sx={{
                    width: 42,
                    height: 42,
                    objectFit: "contain",
                  }}
                />
              </Box>

              {/* Title */}
              <Typography
                component="h3"
                sx={{
                  fontFamily: "Raleway, Noto Sans Arabic, Arial, sans-serif",
                  fontSize: { xs: 24, md: 30 },
                  fontWeight: 800,
                  color: "text.primary",
                }}
              >
                Our {item.title}
              </Typography>

              {/* Description */}
              <Typography
                sx={{
                  fontFamily: "Outfit, Noto Sans Arabic, Arial, sans-serif",
                  fontSize: { xs: 15, md: 17 },
                  lineHeight: 1.8,
                  color: "text.secondary",
                }}
              >
                {item.description}
              </Typography>
            </Stack>
          </Card>
        ))}
      </Box>
    </Box>
  );
}