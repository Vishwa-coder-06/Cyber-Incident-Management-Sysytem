import { Box, Typography } from "@mui/material";
import { useThemeMode } from "../../../contexts/ThemeContext";

function DashboardHeader() {
  const { colors } = useThemeMode();
  return (
    <Box sx={{ mb: 4 }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          color: colors.textPrimary,
          mb: 1,
        }}
      >
        Reporter dashboard
      </Typography>

      <Typography
        sx={{
          color: colors.textSecondary,
          fontSize: 16,
        }}
      >
        Overview of your submitted incidents
      </Typography>
    </Box>
  );
}

export default DashboardHeader;