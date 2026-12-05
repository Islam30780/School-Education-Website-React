import { Avatar, Box, Card, Stack, Typography } from "@mui/material";
import Star from "@mui/icons-material/Star";
import DavidK from "../../assets/icons/DavidK.svg";
import EmilyL from "../../assets/icons/EmilyL.svg";
import JenniferB from "../../assets/icons/JenniferB.svg";
import { SchoolCarousel } from "../education/SchoolCarousel";
import { SchoolSection } from "../education/SchoolSections";
import { panel } from "../education/schoolStyles";

const jennifer = {
  title: "Jennifer B",
  image: JenniferB,
  quote: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!",
};

const testimonials = [
  ...[1, 2, 3, 4].map((id) => ({ ...jennifer, id })),
  {
    id: 5,
    title: "Emily L",
    image: EmilyL,
    quote: "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
  },
  {
    id: 6,
    title: "David K",
    image: DavidK,
    quote: "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.",
  },
];

const breakpoints = { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } };

function TestimonialCard({ title, image, quote }) {
  return (
    <Card sx={{ ...panel, height: "100%", textAlign: "center", p: { xs: 3, md: 4 } }}>
      <Stack spacing={1.5} sx={{ alignItems: "center" }}>
        <Avatar src={image} alt="" sx={{ width: 64, height: 64 }} />
        <Typography variant="h3" sx={{ fontSize: 20 }}>{title}</Typography>
        <Box role="img" aria-label="5 out of 5 stars" sx={{ display: "flex", color: "primary.main" }}>
          {Array.from({ length: 5 }, (_, index) => <Star key={index} />)}
        </Box>
        <Typography color="text.secondary">{quote}</Typography>
      </Stack>
    </Card>
  );
}

export function Testimonials() {
  return (
    <SchoolSection
      id="testimonials"
      label="Their Happy Words 🤗"
      title="Our Testimonials"
      description="Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally."
      sx={{ maxWidth: 1216, mx: "auto", px: { xs: 2, md: 4 }, py: { xs: 4, md: 6 } }}
    >
      <SchoolCarousel label="Testimonial carousel" items={testimonials} breakpoints={breakpoints}
        renderItem={(item) => <TestimonialCard {...item} />} />
    </SchoolSection>
  );
}
