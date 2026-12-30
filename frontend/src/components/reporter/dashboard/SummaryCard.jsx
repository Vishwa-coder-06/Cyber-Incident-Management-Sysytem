import { Paper, Typography } from "@mui/material";
import { useThemeMode } from "../../../contexts/ThemeContext";

function SummaryCard({ title, value, color }) {
  const { colors } = useThemeMode();
  return (
    <Paper
      elevation={0}
      sx={{
        bgcolor: colors.cardAltBg,
        border: `1px solid ${colors.border}`,
        borderRadius: 2,
        p: 3,
      }}
    >
      <Typography
        sx={{
          color: colors.textSecondary,
          fontSize: 14,
          mb: 1,
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="h3"
        sx={{
          color: color,
          fontWeight: 700,
        }}
      >
        {value}
      </Typography>
    </Paper>
  );
}

export default SummaryCard;