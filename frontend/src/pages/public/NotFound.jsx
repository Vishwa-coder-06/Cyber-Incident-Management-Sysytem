import { Box, Button, Typography } from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#1A1A1A",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        p: 4,
      }}
    >
      <SecurityIcon sx={{ fontSize: 64, color: "#1565C0", mb: 2 }} />
      <Typography variant="h2" fontWeight={700} gutterBottom>
        404
      </Typography>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Page Not Found
      </Typography>
      <Typography sx={{ color: "#9CA3AF", mb: 4, maxWidth: 420 }}>
        The page you are looking for does not exist or has been moved.
      </Typography>
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant="contained"
          onClick={() => navigate("/")}
          sx={{ bgcolor: "#1565C0", textTransform: "none", px: 3 }}
        >
          Go Home
        </Button>
        <Button
          variant="outlined"
          onClick={() => navigate("/login")}
          sx={{ color: "#FFFFFF", borderColor: "#555", textTransform: "none", px: 3 }}
        >
          Sign In
        </Button>
      </Box>
    </Box>
  );
}

export default NotFound;
