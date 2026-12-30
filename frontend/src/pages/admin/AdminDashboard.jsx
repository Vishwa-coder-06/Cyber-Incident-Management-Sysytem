import { Box, Typography } from "@mui/material";
import AdminDashboardContent from "../../components/admin/AdminDashboardContent";

function AdminDashboard() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Admin Dashboard
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        System-wide metrics and health overview
      </Typography>

      <AdminDashboardContent />

    </Box>
  );
}

export default AdminDashboard;