import { Box, Typography } from "@mui/material";
import LoginLeftPanel from "../../components/public/LoginLeftPanel";
import RegisterForm from "../../components/public/RegisterForm";

function Register() {
  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
      }}
    >
      <LoginLeftPanel />
      <Box
        sx={{
          flex: 1,
          bgcolor: "#1A1A1A",
          color: "#FFFFFF",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: { xs: 3, md: 6 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 440 }}>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Create your account
          </Typography>
          <Typography sx={{ color: "#B0B0B0", mb: 3 }}>
            Register as a SecureOps Reporter
          </Typography>
          <RegisterForm />
        </Box>
      </Box>
    </Box>
  );
}

export default Register;
