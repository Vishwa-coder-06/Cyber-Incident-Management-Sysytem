import { useState } from "react";
import {
  Box,
  Button,
  Link,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/authServices";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function RegisterForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    department: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      bgcolor: "#1A1A1A",
      "& fieldset": { borderColor: "#CCCCCC" },
      "&:hover fieldset": { borderColor: "#1565C0" },
      "&.Mui-focused fieldset": { borderColor: "#1565C0", borderWidth: 2 },
    },
    "& .MuiInputBase-input": { color: "#ffffff" },
    "& input": { color: "#ffffff" },
    "& .MuiInputLabel-root": { color: "#ffffff" },
    "& .MuiInputLabel-root.Mui-focused": { color: "#ffffff" },
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    setSuccess("");

    const fullName = form.fullName.trim();
    const email = form.email.trim().toLowerCase();

    if (!fullName) {
      setError("Full name is required.");
      return;
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (!/[A-Za-z]/.test(form.password) || !/[0-9]/.test(form.password)) {
      setError("Password must include at least one letter and one number.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const nameParts = fullName.split(/\s+/);
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ") || "User";

    try {
      setLoading(true);
      await registerUser({
        firstName,
        lastName,
        email,
        password: form.password,
        department: form.department.trim() || null,
        phone: form.phone.trim() || null,
      });
      setSuccess("Account created successfully! Redirecting to login...");
      setTimeout(() => navigate("/login", { replace: true }), 1200);
    } catch (err) {
      if (!err.response) {
        setError("Unable to connect to the server. Please try again.");
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Registration failed. Please check your details and try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <TextField
        fullWidth
        label="Full Name"
        placeholder="Jane Doe"
        margin="dense"
        value={form.fullName}
        onChange={handleChange("fullName")}
        sx={inputStyle}
      />

      <TextField
        fullWidth
        label="Email"
        placeholder="name@company.com"
        margin="dense"
        value={form.email}
        onChange={handleChange("email")}
        autoComplete="email"
        sx={inputStyle}
      />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.5, mt: 0.5 }}>
        <TextField
          label="Department (optional)"
          placeholder="Security / IT"
          margin="dense"
          value={form.department}
          onChange={handleChange("department")}
          sx={inputStyle}
        />
        <TextField
          label="Phone (optional)"
          placeholder="+1 555 0100"
          margin="dense"
          value={form.phone}
          onChange={handleChange("phone")}
          sx={inputStyle}
        />
      </Box>

      <TextField
        fullWidth
        label="Password"
        type={showPassword ? "text" : "password"}
        margin="dense"
        value={form.password}
        onChange={handleChange("password")}
        helperText="At least 8 characters with letters and numbers"
        FormHelperTextProps={{ sx: { color: "#9CA3AF" } }}
        sx={inputStyle}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                  sx={{ color: "#ffffff" }}
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />

      <TextField
        fullWidth
        label="Confirm Password"
        type={showPassword ? "text" : "password"}
        margin="dense"
        value={form.confirmPassword}
        onChange={handleChange("confirmPassword")}
        sx={{ ...inputStyle, mb: 2 }}
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2, bgcolor: "#2D1616", color: "#FCA5A5" }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2, bgcolor: "#132A1B", color: "#86EFAC" }}>
          {success}
        </Alert>
      )}

      <Button
        fullWidth
        type="submit"
        variant="contained"
        size="large"
        disabled={loading}
        sx={{ py: 1.4, fontWeight: 600, textTransform: "none", fontSize: 16 }}
      >
        {loading ? "Creating account..." : "Create Account"}
      </Button>

      <Typography align="center" sx={{ mt: 3, color: "#B0B0B0", fontSize: 14 }}>
        Already have an account?{" "}
        <Link
          component={RouterLink}
          to="/login"
          underline="hover"
          sx={{ color: "#4DA3FF", fontWeight: 600 }}
        >
          Sign in
        </Link>
      </Typography>
    </Box>
  );
}

export default RegisterForm;
