import { Box, Typography } from "@mui/material";
import AnalystDashboardContent from "../../components/analyst/AnalystDashboardContent";

function AnalystDashboard() {
  return (
    <Box>
      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Analyst Dashboard
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Your workload and recent activity
      </Typography>

      <AnalystDashboardContent />
    </Box>
  );
}

export default AnalystDashboard;