import { Box, Typography } from "@mui/material";
import ManagerDashboardContent from "../../components/manager/ManagerDashboardContent";

function ManagerDashboard() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Manager Dashboard
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Team performance and incident overview
      </Typography>

      <ManagerDashboardContent />

    </Box>
  );
}

export default ManagerDashboard;