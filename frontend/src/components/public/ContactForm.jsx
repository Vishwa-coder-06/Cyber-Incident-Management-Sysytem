import { useState } from "react";
import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSent(false);
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <Box sx={{ bgcolor: "#2F2F2F", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="sm">
        <Typography variant="h3" align="center" fontWeight="bold" sx={{ color: "#f8fbff" }}>
          Get in touch
        </Typography>

        <Typography align="center" sx={{ color: "#f8fbff", mt: 2, mb: 5 }}>
          Questions or support? We&apos;re here to help.
        </Typography>

        <Paper
          component="form"
          onSubmit={handleSubmit}
          elevation={0}
          sx={{ bgcolor: "#2A2A2A", p: 4, borderRadius: 2 }}
        >
          <TextField
            fullWidth
            label="Your name"
            margin="normal"
            value={form.name}
            onChange={handleChange("name")}
            sx={inputStyle}
          />

          <TextField
            fullWidth
            label="Email address"
            margin="normal"
            value={form.email}
            onChange={handleChange("email")}
            sx={inputStyle}
          />

          <TextField
            fullWidth
            label="Subject"
            margin="normal"
            value={form.subject}
            onChange={handleChange("subject")}
            sx={inputStyle}
          />

          <TextField
            fullWidth
            label="Message"
            multiline
            rows={6}
            margin="normal"
            value={form.message}
            onChange={handleChange("message")}
            sx={inputStyle}
          />

          {error && (
            <Alert severity="error" sx={{ mt: 2, bgcolor: "#2D1616", color: "#FCA5A5" }}>
              {error}
            </Alert>
          )}
          {sent && (
            <Alert severity="success" sx={{ mt: 2, bgcolor: "#132A1B", color: "#86EFAC" }}>
              Thank you for contacting SecureOps support. Our team will respond shortly.
            </Alert>
          )}

          <Button
            fullWidth
            type="submit"
            variant="outlined"
            sx={{
              mt: 3,
              height: 50,
              color: "#FFFFFF",
              borderColor: "#555555",
              textTransform: "none",
              "&:hover": { bgcolor: "#1565C0", borderColor: "#1565C0" },
            }}
          >
            Send message
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}

export default ContactForm;
