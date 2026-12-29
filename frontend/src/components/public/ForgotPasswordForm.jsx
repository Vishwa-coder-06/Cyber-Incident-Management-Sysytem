import { useState } from "react";
import { Box, Typography, Button, Link, TextField, Alert } from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Link as RouterLink } from "react-router-dom";

function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#0D5BD7",
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          width: "100%",
          maxWidth: 380,
          mx: 2,
          bgcolor: "#2D2D2D",
          borderRadius: 4,
          p: 5,
          textAlign: "center",
          boxShadow: "0 25px 60px rgba(0,0,0,0.35)",
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            bgcolor: "#1565C0",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mx: "auto",
            mb: 4,
          }}
        >
          <LockOutlinedIcon sx={{ color: "#fff", fontSize: 32 }} />
        </Box>

        <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, mb: 1 }}>
          Forgot your password?
        </Typography>

        <Typography sx={{ color: "#A0A0A0", fontSize: 14, mb: 4 }}>
          Enter your email and we&apos;ll send a reset link.
        </Typography>

        <Typography
          sx={{
            textAlign: "left",
            color: "#FFFFFF",
            fontSize: 14,
            fontWeight: 600,
            mb: 1,
          }}
        >
          Email address
        </Typography>

        <TextField
          fullWidth
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              bgcolor: "#3A3A3A",
              color: "#FFFFFF",
              borderRadius: 2,
              "& fieldset": { borderColor: "#555555" },
              "&:hover fieldset": { borderColor: "#FFFFFF" },
              "&.Mui-focused fieldset": { borderColor: "#1565C0", borderWidth: 2 },
              "& input": { color: "#FFFFFF" },
            },
            "& .MuiInputBase-input::placeholder": { color: "#BDBDBD", opacity: 1 },
          }}
        />

        {error && (
          <Alert severity="error" sx={{ mb: 2, textAlign: "left", bgcolor: "#2D1616", color: "#FCA5A5" }}>
            {error}
          </Alert>
        )}

        {submitted && (
          <Alert severity="info" sx={{ mb: 2, textAlign: "left", bgcolor: "#13263A", color: "#93C5FD" }}>
            If an account exists for {email.trim()}, please contact your SecureOps administrator to reset your password.
          </Alert>
        )}

        <Button
          fullWidth
          type="submit"
          variant="outlined"
          sx={{
            height: 52,
            color: "#FFFFFF",
            borderColor: "#FFFFFF",
            borderWidth: 2,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
            transition: "0.3s",
            "&:hover": {
              bgcolor: "#FFFFFF",
              color: "#121212",
              borderColor: "#FFFFFF",
            },
          }}
        >
          Send reset link
        </Button>

        <Link
          component={RouterLink}
          to="/login"
          underline="none"
          sx={{
            display: "block",
            mt: 3,
            color: "#4DA3FF",
            fontSize: 14,
            textAlign: "center",
            "&:hover": { textDecoration: "underline" },
          }}
        >
          Back to login
        </Link>
      </Box>
    </Box>
  );
}

export default ForgotPasswordForm;
