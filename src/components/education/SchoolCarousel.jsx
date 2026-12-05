import { Box } from "@mui/material";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const modules = [A11y, Keyboard, Navigation, Pagination];

export function SchoolCarousel({ label, items, renderItem, breakpoints }) {
  return (
    <Box role="region" aria-label={label} sx={{
      minWidth: 0,
      "--swiper-navigation-size": "18px",
      "--swiper-theme-color": "var(--mui-palette-text-primary)",
      "& .swiper": { px: 1, pt: 1, pb: 7 },
      "& .swiper-slide": { height: "auto" },
      "& .swiper-button-prev, & .swiper-button-next": {
        top: "auto", bottom: 0, mt: 0, width: 40, height: 38, border: 2,
        borderColor: "divider", borderRadius: 1, bgcolor: "background.paper", zIndex: 11,
      },
      "& .swiper-pagination": { bottom: 10 },
    }}>
      <Swiper
        modules={modules}
        navigation
        keyboard={{ enabled: true, onlyInViewport: true }}
        pagination={{ clickable: true }}
        loop
        spaceBetween={20}
        breakpoints={breakpoints}
        a11y={{ prevSlideMessage: "Previous slide", nextSlideMessage: "Next slide" }}
      >
        {items.map((item) => <SwiperSlide key={item.id ?? item.title}>{renderItem(item)}</SwiperSlide>)}
      </Swiper>
    </Box>
  );
}
