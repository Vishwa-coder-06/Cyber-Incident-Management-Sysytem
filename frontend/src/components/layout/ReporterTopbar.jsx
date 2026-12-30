import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Avatar,
  Badge,
  Box,
  Tooltip,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SecurityIcon from "@mui/icons-material/Security";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import { useState, useEffect } from "react";
import { getUnreadCount } from "../../services/notificationService";

import { useAuth } from "../../contexts/AuthContext";
import { useThemeMode } from "../../contexts/ThemeContext";
import UserAvatar from "../common/UserAvatar";

function ReporterTopbar({
  onMenuClick,
  onMenuMouseEnter,
  onMenuMouseLeave,
  username = "Reporter",
  role = "Reporter",
}) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();
  const [unreadCount, setUnreadCount] = useState(0);

  const displayName = user?.firstName
    ? `${user.firstName} ${user.lastName ?? ""}`.trim()
    : user?.username ?? username;

  useEffect(() => {
    const refresh = () => {
      getUnreadCount()
        .then((count) => setUnreadCount(typeof count === "number" ? count : 0))
        .catch(() => setUnreadCount(0));
    };
    refresh();
    window.addEventListener("notifications-updated", refresh);
    const interval = setInterval(refresh, 30000);
    return () => {
      window.removeEventListener("notifications-updated", refresh);
      clearInterval(interval);
    };
  }, []);

  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        bgcolor: "#166b37",
        color: "#111827",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <Toolbar sx={{ minHeight: 64, height: 64 }}>

        <IconButton
          edge="start"
          onClick={onMenuClick}
          onMouseEnter={onMenuMouseEnter}
          onMouseLeave={onMenuMouseLeave}
          sx={{ color: "#ffffff" }}
        >
          <MenuIcon />
        </IconButton>

        <SecurityIcon sx={{ color: "#ffffff", mx: 1 }} />

        <Typography variant="h6" sx={{ fontWeight: "bold", color: "#ffffff" }}>
          SecureOps
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Tooltip title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          <IconButton sx={{ color: "#fff" }} onClick={toggleTheme}>
            {isDark ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>

        <IconButton sx={{ color: "#fff" }} onClick={() => navigate("/reporter/notifications")}>
          <Badge badgeContent={unreadCount} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>

        {/* Clickable avatar + name → profile */}
        <Box
          sx={{
            display: "flex", alignItems: "center", cursor: "pointer", ml: 1,
            borderRadius: 2, px: 1, py: 0.5,
            "&:hover": { bgcolor: "rgba(255,255,255,0.12)" },
            transition: "background 0.2s",
          }}
          onClick={() => navigate("/reporter/profile")}
        >
          <UserAvatar user={user} size={36} sx={{ bgcolor: "rgba(255,255,255,0.25)" }} />
          <Box sx={{ ml: 1 }}>
            <Typography variant="body2" fontWeight="bold" sx={{ color: "#fff", lineHeight: 1.2 }}>
              {displayName}
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.7)" }}>
              {user?.role ?? role}
            </Typography>
          </Box>
        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default ReporterTopbar;