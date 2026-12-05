import { Box, Stack } from "@mui/material";
import Facebook from "@mui/icons-material/Facebook";
import LinkedIn from "@mui/icons-material/LinkedIn";
import Twitter from "@mui/icons-material/Twitter";

const channels = [
  ["Facebook", Facebook],
  ["Twitter", Twitter],
  ["LinkedIn", LinkedIn],
];

export function SocialIcons({ sx, iconSx }) {
  return (
    <Stack direction="row" spacing={1.5} sx={sx}>
      {channels.map(([label, Icon]) => (
        <Box key={label} component="span" role="img" aria-label={label} sx={{
          width: 48, height: 48, display: "grid", placeItems: "center",
          border: 2, borderColor: "divider", borderRadius: "8px",
          bgcolor: "secondary.main", color: "secondary.contrastText", ...iconSx,
        }}>
          <Icon fontSize="small" />
        </Box>
      ))}
    </Stack>
  );
}
