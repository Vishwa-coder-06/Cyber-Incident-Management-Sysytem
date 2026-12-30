import { Box, Typography } from "@mui/material";
import AuditLogsContent from "../../components/admin/AuditLogsContent";

function AuditLogs() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Audit Logs
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Complete history of all system actions
      </Typography>

      <AuditLogsContent />

    </Box>
  );
}

export default AuditLogs;