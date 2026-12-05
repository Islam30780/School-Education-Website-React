export const panel = {
  border: 2, borderColor: "divider", borderRadius: "12px",
  boxShadow: "6px 6px #262626",
};

export const cardGrid = {
  display: "grid", gridTemplateColumns: {
    xs: "minmax(0, 1fr)", md: "repeat(2, minmax(0, 1fr))", lg: "repeat(3, minmax(0, 1fr))",
  },
  gap: { xs: 3, md: 4 },
};

export function originalImage(file) {
  return import.meta.env.BASE_URL + "images/reference/" + encodeURIComponent(file);
}

export const schoolWidth = {
  maxWidth: { sm: 640, md: 768, lg: 1024, xl: 1280 },
  "@media (min-width: 1536px)": { maxWidth: 1536 },
  px: { xs: 2, md: 4, lg: 5, xl: 20 },
};
