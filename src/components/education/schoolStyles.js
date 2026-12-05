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
