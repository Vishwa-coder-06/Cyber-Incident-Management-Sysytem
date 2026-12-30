import { Box, Typography } from "@mui/material";
import IncidentDetailsContent from "../../components/reporter/IncidentDetailsContent";
import { useThemeMode } from "../../contexts/ThemeContext";

function IncidentDetails() {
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
        Incident Details
      </Typography>

      <Typography
        sx={{
          color: colors.textSecondary,
          mb: 4,
        }}
      >
        #INC-041 · Suspicious login from unknown IP
      </Typography>

      <IncidentDetailsContent />
    </Box>
  );
}

export default IncidentDetails;