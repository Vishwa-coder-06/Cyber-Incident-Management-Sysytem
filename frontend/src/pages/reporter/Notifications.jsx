import { Box, Typography } from "@mui/material";
import NotificationsContent from "../../components/reporter/NotificationsContent";
import { useThemeMode } from "../../contexts/ThemeContext";

function Notifications() {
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
        Notifications
      </Typography>

      <Typography
        sx={{
          color: colors.textSecondary,
          mb: 4,
        }}
      >
        Updates on your incidents and assignments
      </Typography>

      <NotificationsContent />
    </Box>
  );
}

export default Notifications;