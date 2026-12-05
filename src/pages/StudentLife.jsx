import { Box } from "@mui/material";
import { FeatureCards, PageIntro, PhotoCard, SchoolPage, SchoolSection } from "../components/education/SchoolSections";
import { cardGrid } from "../components/education/schoolStyles";
import {
  studentLifeOverview, activitiesHeading, activities, eventsHeading, events, recognitionHeading, recognitions,
} from "../data/activities";

export function StudentLife() {
  return (
    <SchoolPage>
      <PageIntro {...studentLifeOverview} />
      <SchoolSection {...activitiesHeading} id="activities"><FeatureCards items={activities} /></SchoolSection>
      <SchoolSection {...eventsHeading} id="events-celebrations">
        <Box sx={cardGrid}>{events.map((event) => <PhotoCard key={event.title} {...event} />)}</Box>
      </SchoolSection>
      <SchoolSection {...recognitionHeading} id="recognitions"><FeatureCards items={recognitions} /></SchoolSection>
    </SchoolPage>
  );
}
