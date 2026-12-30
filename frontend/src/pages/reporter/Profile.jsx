import { Box, Typography } from "@mui/material";
import ProfileContent from "../../components/reporter/ProfileContent";
import { useThemeMode } from "../../contexts/ThemeContext";

function Profile() {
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
        Your Profile
      </Typography>

      <Typography
        sx={{
          color: colors.textSecondary,
          mb: 4,
        }}
      >
        Manage your account and preferences
      </Typography>

      <ProfileContent accentColor="#166B37" />
    </Box>
  );
}

export default Profile;