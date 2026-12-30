import { Box, Paper, Typography } from "@mui/material";
import StatusChip from "./StatusChip";
import { useThemeMode } from "../../../contexts/ThemeContext";

function IncidentCard({
  id,
  title,
  source,
  severity,
  status,
  severityColor,
  statusColor,
}) {
  const { colors, isDark } = useThemeMode();
  return (
    <Paper
      elevation={0}
      sx={{
        bgcolor: isDark ? "#3A3A3A" : "#F3F4F6",
        border: isDark ? "none" : `1px solid ${colors.border}`,
        p: 2.5,
        mb: 2,
        borderRadius: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography sx={{ color: colors.textSecondary, fontSize: 13 }}>
            {id}
          </Typography>

         <Typography
              sx={{
              color: colors.textPrimary,
              fontWeight: 600,
             }}
          >
            {title}
          </Typography>

          <Typography
            sx={{
            color: colors.textSecondary,
            fontSize: 14,
            }}
          >
            {source}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 1,
          }}
        >
          <StatusChip
            label={severity}
            color={severityColor}
          />

          <StatusChip
            label={status}
            color={statusColor}
          />
        </Box>
      </Box>
    </Paper>
  );
}

export default IncidentCard;