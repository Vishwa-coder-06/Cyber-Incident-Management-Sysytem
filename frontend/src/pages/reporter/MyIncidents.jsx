import { Box, Typography } from "@mui/material";
import MyIncidentsContent from "../../components/reporter/MyIncidentsContent";
import { useThemeMode } from "../../contexts/ThemeContext";

function MyIncidents() {
  const { colors } = useThemeMode();
  return (
    <Box>
      <Typography
        variant="h4"
        sx={{
          color: colors.textPrimary,
          fontWeight: 700,
        }}
      >
        My Incidents
      </Typography>

      <Typography
        sx={{
          color: colors.textSecondary,
          mb: 4,
        }}
      >
        All incidents submitted by you
      </Typography>

      <MyIncidentsContent />
    </Box>
  );
}

export default MyIncidents;