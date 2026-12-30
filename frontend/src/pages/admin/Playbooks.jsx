import { Box, Typography } from "@mui/material";
import PlaybooksContent from "../../components/admin/PlaybooksContent";

function Playbooks() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Playbook Management
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Create and manage incident response playbooks
      </Typography>

      <PlaybooksContent />

    </Box>
  );
}

export default Playbooks;