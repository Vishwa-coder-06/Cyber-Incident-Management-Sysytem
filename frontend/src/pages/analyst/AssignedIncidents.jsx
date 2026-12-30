import { Box, Typography } from "@mui/material";
import AssignedIncidentsContent from "../../components/analyst/AssignedIncidentsContent";

function AssignedIncidents() {
  return (
    <Box>

      <Typography
        variant="h4"
        sx={{
          color: "var(--text-primary)",
          fontWeight: 700,
        }}
      >
        Assigned incidents
      </Typography>

      <Typography
        sx={{
          color: "var(--text-secondary)",
          mb: 4,
        }}
      >
        Incidents currently assigned to you
      </Typography>

      <AssignedIncidentsContent />

    </Box>
  );
}

export default AssignedIncidents;