import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  Link,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  Alert,
} from "@mui/material";

import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

import { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

const ROLE_DASHBOARDS = {
  ADMIN: "/admin/dashboard",
  MANAGER: "/manager/dashboard",
  ANALYST: "/analyst/dashboard",
  REPORTER: "/reporter/dashboard",
};

function LoginForm() {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState("");
  const googleBtnRef = useRef(null);
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  const redirectByRole = useCallback((role) => {
    const target = ROLE_DASHBOARDS[(role || "").toUpperCase()];
    if (target) {
      navigate(target, { replace: true });
    } else {
      setError("Unknown user role: " + role);
    }
  }, [navigate]);

  const handleGoogleCredential = useCallback(async (response) => {
    if (!response?.credential) {
      setError("Google authentication could not be completed.");
      return;
    }
    setError("");
    setGoogleLoading(true);
    try {
      const data = await loginWithGoogle(response.credential);
      redirectByRole(data.role);
    } catch (err) {
      if (!err.response) {
        setError("Unable to connect to the server. Please try again.");
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Google authentication could not be completed.");
      }
    } finally {
      setGoogleLoading(false);
    }
  }, [loginWithGoogle, redirectByRole]);

  useEffect(() => {
    if (!googleClientId || !googleBtnRef.current) return;

    const initGoogle = () => {
      if (!window.google?.accounts?.id || !googleBtnRef.current) return false;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: handleGoogleCredential,
      });
      googleBtnRef.current.innerHTML = "";
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: "filled_black",
        size: "large",
        text: "continue_with",
        shape: "rectangular",
        width: googleBtnRef.current.offsetWidth || 380,
      });
      return true;
    };

    if (!initGoogle()) {
      const timer = setInterval(() => {
        if (initGoogle()) clearInterval(timer);
      }, 300);
      return () => clearInterval(timer);
    }
  }, [googleClientId, handleGoogleCredential]);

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

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading || googleLoading) return;
    setError("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      setLoading(true);
      const data = await login(trimmedEmail, password);
      redirectByRole(data.role);
    } catch (err) {
      if (!err.response) {
        setError("Unable to connect to the server. Please try again.");
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError("Login failed. Please check your email and password.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <TextField
        fullWidth
        label="Email"
        placeholder="name@company.com"
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
        sx={inputStyle}
      />

      <TextField
        fullWidth
        label="Password"
        type={showPassword ? "text" : "password"}
        margin="normal"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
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

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 1,
          mb: 3,
        }}
      >
        <FormControlLabel
          control={
            <Checkbox
              defaultChecked
              sx={{
                color: "#ffffff",
                "&.Mui-checked": { color: "#1565C0" },
              }}
            />
          }
          label="Remember me"
          sx={{ "& .MuiFormControlLabel-label": { fontSize: "14px" } }}
        />

        <Link
          component={RouterLink}
          to="/forgot-password"
          underline="hover"
          sx={{ color: "#4DA3FF", fontSize: "14px" }}
        >
          Forgot password?
        </Link>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2, bgcolor: "#2D1616", color: "#FCA5A5" }}>
          {error}
        </Alert>
      )}

      <Button
        fullWidth
        type="submit"
        variant="contained"
        size="large"
        disabled={loading || googleLoading}
        sx={{
          py: 1.4,
          fontWeight: 600,
          textTransform: "none",
          fontSize: 16,
        }}
      >
        {loading ? "Signing in..." : "Sign In"}
      </Button>

      <Divider sx={{ my: 3, borderColor: "#333333", color: "#888888", fontSize: 13 }}>
        OR
      </Divider>

      {googleClientId ? (
        <Box
          ref={googleBtnRef}
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            minHeight: 44,
          }}
        />
      ) : (
        <Button
          fullWidth
          variant="outlined"
          size="large"
          disabled={loading || googleLoading}
          onClick={() =>
            setError("Google Sign-In is not configured. Set VITE_GOOGLE_CLIENT_ID in frontend/.env.")
          }
          sx={{
            py: 1.2,
            color: "#FFFFFF",
            borderColor: "#444444",
            bgcolor: "#222222",
            textTransform: "none",
            fontWeight: 600,
            gap: 1.5,
            "&:hover": { borderColor: "#1565C0", bgcolor: "#2A2A2A" },
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
          </svg>
          Continue with Google
        </Button>
      )}

      <Typography align="center" sx={{ mt: 3, color: "#B0B0B0", fontSize: 14 }}>
        Don&apos;t have an account?{" "}
        <Link
          component={RouterLink}
          to="/register"
          underline="hover"
          sx={{ color: "#4DA3FF", fontWeight: 600 }}
        >
          Create account
        </Link>
      </Typography>

      <Typography
        align="center"
        sx={{ mt: 3, color: "#808080", fontSize: 13 }}
      >
        🔒 Protected by JWT &amp; role-based access control
      </Typography>
    </Box>
  );
}

export default LoginForm;
