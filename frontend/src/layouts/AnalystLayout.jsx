import { useState, useRef } from "react";
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import Topbar from "../components/layout/AnalystTopbar";
import Sidebar from "../components/layout/AnalystSidebar";
import { useAuth } from "../contexts/AuthContext";
import { useThemeMode } from "../contexts/ThemeContext";

function AnalystLayout() {
  const [open, setOpen] = useState(false);
  const closeTimerRef = useRef(null);
  const { user } = useAuth();
  const { colors } = useThemeMode();

  const openMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpen(true);
  };

  const closeMenuImmediate = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setOpen(false);
  };

  const scheduleClose = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setOpen(false), 260);
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: colors.pageBg, color: colors.textPrimary }}>
      <Topbar
        onMenuClick={() => (open ? closeMenuImmediate() : openMenu())}
        onMenuMouseEnter={openMenu}
        onMenuMouseLeave={scheduleClose}
        username={user?.username ?? "Analyst"}
        role={user?.role ?? "Security Analyst"}
      />
      <Sidebar
        open={open}
        onClose={closeMenuImmediate}
        onMouseEnter={openMenu}
        onMouseLeave={scheduleClose}
      />
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}

export default AnalystLayout;