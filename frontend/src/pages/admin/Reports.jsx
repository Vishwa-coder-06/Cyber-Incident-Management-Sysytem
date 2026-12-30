import { Box, Typography } from "@mui/material";
import ReportsContent from "../../components/admin/ReportsContent";

function Reports() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Reports
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Organization-wide incident analytics and metrics
      </Typography>

      <ReportsContent />

    </Box>
  );
}

export default Reports;