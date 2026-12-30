import {
  Drawer,
  Toolbar,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useThemeMode } from "../../contexts/ThemeContext";

import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import AssessmentIcon from "@mui/icons-material/Assessment";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";

const drawerWidth = 260;

function AdminSidebar({ open, onClose, onMouseEnter, onMouseLeave }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const { colors, isDark } = useThemeMode();

  const handleLogout = () => {
    logout();
    navigate("/login");
    onClose();
  };

  const activeStyle = (path) => ({
    mx: 2,
    mt: 1,
    borderRadius: 2,

    bgcolor:
      location.pathname === path ? "#C62828" : "transparent",
    color: location.pathname === path ? "#FFFFFF" : colors.textPrimary,
    "& .MuiListItemIcon-root": {
      color: location.pathname === path ? "#FFFFFF" : colors.iconColor,
    },

    "&:hover": {
      bgcolor:
        location.pathname === path
          ? "#D32F2F"
          : isDark ? "rgba(241, 21, 21, 0.38)" : "rgba(198, 40, 40, 0.12)",
    },
  });

  return (
    <Drawer
      open={open}
      onClose={onClose}
      variant="temporary"
      hideBackdrop
      ModalProps={{ disableScrollLock: true, disableEnforceFocus: true, disableAutoFocus: true }}
      slotProps={{ paper: { onMouseEnter, onMouseLeave } }}
      sx={{
        pointerEvents: "none",
        "& .MuiDrawer-paper": {
          pointerEvents: "auto",
          width: drawerWidth,
          bgcolor: colors.sidebarBg,
          color: colors.textPrimary,
          borderRight: `1px solid ${colors.border}`,
          boxShadow: "4px 0 20px rgba(0,0,0,0.25)",
          top: "64px",
          height: "calc(100% - 64px)",
        },
      }}
    >
      <Toolbar />

      <Typography
        sx={{
          px: 3,
          pb: 2,
          color: colors.textSecondary,
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        Administrator
      </Typography>

      <List>

        {/* Dashboard */}

        <ListItemButton
          sx={activeStyle("/admin/dashboard")}
          onClick={() => {
            navigate("/admin/dashboard");
            onClose();
          }}
        >
          <ListItemIcon>
            <DashboardIcon sx={{ color: "inherit" }} />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        {/* User Management */}

        <ListItemButton
          sx={activeStyle("/admin/user-management")}
          onClick={() => {
            navigate("/admin/user-management");
            onClose();
          }}
        >
          <ListItemIcon>
            <GroupIcon sx={{ color: "inherit" }} />
          </ListItemIcon>
          <ListItemText primary="User Management" />
        </ListItemButton>

        {/* Playbooks */}

        <ListItemButton
          sx={activeStyle("/admin/playbooks")}
          onClick={() => {
            navigate("/admin/playbooks");
            onClose();
          }}
        >
          <ListItemIcon>
            <MenuBookIcon sx={{ color: "inherit" }} />
          </ListItemIcon>
          <ListItemText primary="Playbooks" />
        </ListItemButton>

        {/* Knowledge Base */}

        <ListItemButton
          sx={activeStyle("/admin/knowledge-base-mgmt")}
          onClick={() => {
            navigate("/admin/knowledge-base-mgmt");
            onClose();
          }}
        >
          <ListItemIcon>
            <SchoolIcon sx={{ color: "inherit" }} />
          </ListItemIcon>
          <ListItemText primary="Knowledge Base" />
        </ListItemButton>

        {/* Reports */}

        <ListItemButton
          sx={activeStyle("/admin/reports")}
          onClick={() => {
            navigate("/admin/reports");
            onClose();
          }}
        >
          <ListItemIcon>
            <AssessmentIcon sx={{ color: "inherit" }} />
          </ListItemIcon>
          <ListItemText primary="Reports" />
        </ListItemButton>

        {/* Audit Logs */}

        <ListItemButton
          sx={activeStyle("/admin/audit-logs")}
          onClick={() => {
            navigate("/admin/audit-logs");
            onClose();
          }}
        >
          <ListItemIcon>
            <ReceiptLongIcon sx={{ color: "inherit" }} />
          </ListItemIcon>
          <ListItemText primary="Audit Logs" />
        </ListItemButton>

        {/* System Settings — UNDER DEVELOPMENT: hidden from nav, code preserved */}

        {/* Profile */}

        <ListItemButton
          sx={activeStyle("/admin/profile")}
          onClick={() => {
            navigate("/admin/profile");
            onClose();
          }}
        >
          <ListItemIcon>
            <PersonIcon sx={{ color: "inherit" }} />
          </ListItemIcon>
          <ListItemText primary="Profile" />
        </ListItemButton>

        {/* Logout */}

        <ListItemButton
          sx={{
            mx: 2,
            mt: 1,
            borderRadius: 2,

            "&:hover": {
              bgcolor: "rgba(255,255,255,0.08)",
            },
          }}
          onClick={handleLogout}
        >
          <ListItemIcon>
            <LogoutIcon sx={{ color: "#EF5350" }} />
          </ListItemIcon>
          <ListItemText primary="Logout" sx={{ color: "#EF5350" }} />
        </ListItemButton>

      </List>
    </Drawer>
  );
}

export default AdminSidebar;