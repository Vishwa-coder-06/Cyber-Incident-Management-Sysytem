import { Box, Typography } from "@mui/material";
import SettingsContent from "../../components/admin/SettingsContent";

function Settings() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        System Settings
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Configure platform-wide security and behavior
      </Typography>

      <SettingsContent />

    </Box>
  );
}

export default Settings;