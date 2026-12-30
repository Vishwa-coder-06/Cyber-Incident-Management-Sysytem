import { Box, Typography } from "@mui/material";
import { useThemeMode } from "../../../contexts/ThemeContext";

function ReportIncidentHeader() {
  const { colors } = useThemeMode();
  return (
    <Box>
      <Typography
        variant="h4"
        fontWeight="bold"
        sx={{ color: colors.textPrimary }}
      >
        Report a new incident
      </Typography>

      <Typography
        sx={{
          color: colors.textSecondary,
          mb: 4,
        }}
      >
        Fill in the details — AI will analyze it after submission.
      </Typography>
    </Box>
  );
}

export default ReportIncidentHeader;
