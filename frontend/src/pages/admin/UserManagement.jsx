import { Box, Typography } from "@mui/material";
import UserManagementContent from "../../components/admin/UserManagementContent";

function UserManagement() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        User Management
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Manage all users and their roles
      </Typography>

      <UserManagementContent />

    </Box>
  );
}

export default UserManagement;