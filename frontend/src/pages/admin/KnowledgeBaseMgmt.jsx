import { Box, Typography } from "@mui/material";
import KnowledgeBaseContent from "../../components/admin/KnowledgeBaseMgmtContent";

function KnowledgeBaseMgmt() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Knowledge Management
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Oversee all KB articles across the system
      </Typography>

      <KnowledgeBaseContent />

    </Box>
  );
}

export default KnowledgeBaseMgmt;