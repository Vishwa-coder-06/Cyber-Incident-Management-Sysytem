import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";
import SecurityIcon from "@mui/icons-material/Security";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";
import { colors } from "../../theme/colors";
import { useAuth } from "../../contexts/AuthContext";

const ROLE_DASHBOARDS = {
  ADMIN: "/admin/dashboard",
  MANAGER: "/manager/dashboard",
  ANALYST: "/analyst/dashboard",
  REPORTER: "/reporter/dashboard",
};

function PublicNavbar() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const dashboardPath = ROLE_DASHBOARDS[(user?.role || "").toUpperCase()] || "/login";

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const go = (path) => {
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "#1565C0",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Toolbar sx={{ minHeight: 64, height: 64 }}>
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1, cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            <SecurityIcon sx={{ color: colors.textPrimary, fontSize: 32 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#ffffff" }}>
              SecureOps
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.path}
                sx={{ color: colors.textPrimary, textTransform: "none" }}
                onClick={() => navigate(item.path)}
              >
                {item.label}
              </Button>
            ))}

            {isAuthenticated ? (
              <Button
                variant="contained"
                sx={{ ml: 2, borderRadius: 3, textTransform: "none", bgcolor: "#0D47A1" }}
                onClick={() => navigate(dashboardPath)}
              >
                Dashboard
              </Button>
            ) : (
              <>
                <Button
                  variant="outlined"
                  sx={{
                    ml: 1,
                    borderRadius: 3,
                    color: "#ffffff",
                    borderColor: "rgba(255,255,255,0.6)",
                    textTransform: "none",
                  }}
                  onClick={() => navigate("/register")}
                >
                  Register
                </Button>
                <Button
                  variant="contained"
                  sx={{ ml: 1, borderRadius: 3, textTransform: "none", bgcolor: "#0D47A1" }}
                  onClick={() => navigate("/login")}
                >
                  Login
                </Button>
              </>
            )}
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            color="inherit"
            edge="end"
            onClick={() => setMobileOpen(true)}
            sx={{ display: { xs: "flex", md: "none" }, color: "#ffffff" }}
            aria-label="open navigation menu"
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{ sx: { width: 240, bgcolor: "#1E1E1E", color: "#FFFFFF" } }}
      >
        <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
          <SecurityIcon sx={{ color: "#1565C0" }} />
          <Typography variant="h6" fontWeight={700}>
            SecureOps
          </Typography>
        </Box>
        <Divider sx={{ borderColor: "#333" }} />
        <List>
          {navItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton onClick={() => go(item.path)}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
          <Divider sx={{ borderColor: "#333", my: 1 }} />
          {isAuthenticated ? (
            <ListItem disablePadding>
              <ListItemButton onClick={() => go(dashboardPath)}>
                <ListItemText primary="Dashboard" />
              </ListItemButton>
            </ListItem>
          ) : (
            <>
              <ListItem disablePadding>
                <ListItemButton onClick={() => go("/login")}>
                  <ListItemText primary="Login" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => go("/register")}>
                  <ListItemText primary="Register" />
                </ListItemButton>
              </ListItem>
            </>
          )}
        </List>
      </Drawer>
    </>
  );
}

export default PublicNavbar;
