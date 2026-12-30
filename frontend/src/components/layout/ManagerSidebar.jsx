import {
  Drawer,
  Toolbar,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useThemeMode } from "../../contexts/ThemeContext";

import DashboardIcon from "@mui/icons-material/Dashboard";
import MailIcon from "@mui/icons-material/Mail";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import AssessmentIcon from "@mui/icons-material/Assessment";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";

const drawerWidth = 260;

function ManagerSidebar({ open, onClose, onMouseEnter, onMouseLeave }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const { colors, isDark } = useThemeMode();

  const handleLogout = () => {
    logout();
    navigate("/login");
    onClose();
  };

  const menuItems = [
    {
      text: "Dashboard",
      icon: <DashboardIcon />,
      path: "/manager/dashboard",
    },
    {
      text: "Incident Queue",
      icon: <MailIcon />,
      path: "/manager/incident-queue",
    },
    {
      text: "Assign Incident",
      icon: <PersonAddAlt1Icon />,
      path: "/manager/assign-incident",
    },
    {
      text: "Workload",
      icon: <AssessmentIcon />,
      path: "/manager/workload",
    },
    {
      text: "Profile",
      icon: <PersonIcon />,
      path: "/manager/profile",
    },
  ];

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
        Incident Manager
      </Typography>

      <List>
        {menuItems.map((item) => {
          const isSelected = location.pathname === item.path;
          return (
          <ListItemButton
            key={item.text}
            selected={isSelected}
            onClick={() => {
              navigate(item.path);
              onClose();
            }}
            sx={{
              mx: 2,
              mb: 1,
              borderRadius: 2,
              color: isSelected ? "#FFFFFF" : colors.textPrimary,

              "&.Mui-selected": {
                bgcolor: "#6C3CE9",
                color: "#FFFFFF",
              },

              "&.Mui-selected:hover": {
                bgcolor: "#6C3CE9",
              },

              "&:hover": {
                bgcolor: isDark ? "#6d3ce98d" : "rgba(108, 60, 233, 0.12)",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: isSelected ? "#FFFFFF" : colors.iconColor,
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.text} />
          </ListItemButton>
          );
        })}

        <ListItemButton
          onClick={handleLogout}
          sx={{
            mx: 2,
            mt: 2,
            borderRadius: 2,

            "&:hover": {
              bgcolor: "#333333",
            },
          }}
        >
          <ListItemIcon>
            <LogoutIcon sx={{ color: "#EF5350" }} />
          </ListItemIcon>

          <ListItemText
            primary="Logout"
            sx={{
              color: "#EF5350",
            }}
          />
        </ListItemButton>
      </List>
    </Drawer>
  );
}

export default ManagerSidebar;