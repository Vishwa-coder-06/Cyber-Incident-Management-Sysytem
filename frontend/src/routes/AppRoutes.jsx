import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

import ReporterLayout from "../layouts/ReporterLayout";
import AnalystLayout from "../layouts/AnalystLayout";
import AdminLayout from "../layouts/AdminLayout";
import ManagerLayout from "../layouts/ManagerLayout";

import Landing from "../pages/public/Landing";
import Login from "../pages/public/Login";
import Register from "../pages/public/Register";
import About from "../pages/public/About";
import Contact from "../pages/public/Contact";
import ForgotPassword from "../pages/public/ForgotPassword";
import NotFound from "../pages/public/NotFound";

import Dashboard from "../pages/reporter/Dashboard";
import ReportIncident from "../pages/reporter/ReportIncident";
import AIAnalysis from "../pages/reporter/AIAnalysis";
import MyIncidents from "../pages/reporter/MyIncidents";
import Profile from "../pages/reporter/Profile";
import IncidentDetails from "../pages/reporter/IncidentDetails";
import Notifications from "../pages/reporter/Notifications";

import AnalystDashboard from "../pages/analyst/AnalystDashboard";
import AssignedIncidents from "../pages/analyst/AssignedIncidents";
import AnalystIncidentDetails from "../pages/analyst/AnalystIncidentDetails";
import Investigation from "../pages/analyst/Investigation";
import Resolution from "../pages/analyst/Resolution";
import KnowledgeBase from "../pages/analyst/KnowledgeBase";
import ArticleView from "../pages/analyst/ArticleView";

import AdminDashboard from "../pages/admin/AdminDashboard";
import UserManagement from "../pages/admin/UserManagement";
import Playbooks from "../pages/admin/Playbooks";
import KnowledgeBaseMgmt from "../pages/admin/KnowledgeBaseMgmt";
import Reports from "../pages/admin/Reports";
import AuditLogs from "../pages/admin/AuditLogs";
import Settings from "../pages/admin/Settings";

import ManagerDashboard from "../pages/manager/ManagerDashboard";
import IncidentQueue from "../pages/manager/IncidentQueue";
import AssignIncident from "../pages/manager/AssignIncident";
import Workload from "../pages/manager/Workload";
import SharedProfile from "../pages/shared/SharedProfile";

const ROLE_DASHBOARDS = {
  ADMIN: "/admin/dashboard",
  MANAGER: "/manager/dashboard",
  ANALYST: "/analyst/dashboard",
  REPORTER: "/reporter/dashboard",
};

function ProtectedRoute({ allowedRole, children }) {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  const currentRole = (user?.role || "").toUpperCase();
  if (allowedRole && currentRole !== allowedRole) {
    return <Navigate to={ROLE_DASHBOARDS[currentRole] || "/login"} replace />;
  }
  return children;
}

function PublicAuthRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  if (isAuthenticated && user?.role) {
    const target = ROLE_DASHBOARDS[user.role.toUpperCase()];
    if (target) {
      return <Navigate to={target} replace />;
    }
  }
  return children;
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/login"
          element={
            <PublicAuthRoute>
              <Login />
            </PublicAuthRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicAuthRoute>
              <Register />
            </PublicAuthRoute>
          }
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Reporter Routes */}
        <Route
          element={
            <ProtectedRoute allowedRole="REPORTER">
              <ReporterLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/reporter/dashboard" element={<Dashboard />} />
          <Route path="/reporter/report-incident" element={<ReportIncident />} />
          <Route path="/reporter/ai-analysis" element={<AIAnalysis />} />
          <Route path="/reporter/my-incidents" element={<MyIncidents />} />
          <Route path="/reporter/incident-details" element={<IncidentDetails />} />
          <Route path="/reporter/incident-details/:incidentId" element={<IncidentDetails />} />
          <Route path="/reporter/notifications" element={<Notifications />} />
          <Route path="/reporter/profile" element={<Profile />} />
        </Route>

        {/* Analyst Routes */}
        <Route
          element={
            <ProtectedRoute allowedRole="ANALYST">
              <AnalystLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/analyst/dashboard" element={<AnalystDashboard />} />
          <Route path="/analyst/assigned-incidents" element={<AssignedIncidents />} />
          <Route path="/analyst/incidents" element={<AssignedIncidents />} />
          <Route path="/analyst/incident-details" element={<AnalystIncidentDetails />} />
          <Route path="/analyst/incident-details/:incidentId" element={<AnalystIncidentDetails />} />
          <Route path="/analyst/investigation" element={<Investigation />} />
          <Route path="/analyst/investigation/:incidentId" element={<Investigation />} />
          <Route path="/analyst/resolution" element={<Resolution />} />
          <Route path="/analyst/resolution/:incidentId" element={<Resolution />} />
          <Route path="/analyst/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/analyst/article-view" element={<ArticleView />} />
          <Route path="/analyst/article-view/:articleId" element={<ArticleView />} />
          <Route path="/analyst/notifications" element={<Notifications />} />
          <Route path="/analyst/profile" element={<SharedProfile />} />
        </Route>

        {/* Admin Routes */}
        <Route
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/user-management" element={<UserManagement />} />
          <Route path="/admin/playbooks" element={<Playbooks />} />
          <Route path="/admin/knowledge-base-mgmt" element={<KnowledgeBaseMgmt />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/audit-logs" element={<AuditLogs />} />
          <Route path="/admin/settings" element={<Settings />} />
          <Route path="/admin/notifications" element={<Notifications />} />
          <Route path="/admin/profile" element={<SharedProfile />} />
        </Route>

        {/* Manager Routes */}
        <Route
          element={
            <ProtectedRoute allowedRole="MANAGER">
              <ManagerLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          <Route path="/manager/incident-queue" element={<IncidentQueue />} />
          <Route path="/manager/assign-incident" element={<AssignIncident />} />
          <Route path="/manager/assign-incident/:incidentId" element={<AssignIncident />} />
          <Route path="/manager/workload" element={<Workload />} />
          <Route path="/manager/notifications" element={<Notifications />} />
          <Route path="/manager/profile" element={<SharedProfile />} />
        </Route>

        {/* 404 Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
