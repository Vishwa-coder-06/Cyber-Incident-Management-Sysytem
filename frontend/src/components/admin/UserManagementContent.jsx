import { useState, useEffect, useCallback } from "react";
import {
  Paper, Box, TextField, Button, Table, TableHead, TableBody,
  TableRow, TableCell, Avatar, Chip, CircularProgress, Typography,
  Dialog, DialogTitle, DialogContent, DialogActions, MenuItem,
  IconButton, Snackbar, Alert, Divider,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CloseIcon from "@mui/icons-material/Close";
import ConfirmDialog from "../common/ConfirmDialog";
import {
  getAllUsers,
  searchUsers,
  createUser,
  updateUser,
  updateUserStatus,
  deleteUser,
} from "../../services/userService";

const ROLE_COLORS = {
  ADMIN: "#B91C1C",
  MANAGER: "#7E22CE",
  ANALYST: "#16A34A",
  REPORTER: "#2563EB",
};
const ROLES = ["ADMIN", "MANAGER", "ANALYST", "REPORTER"];
const STATUSES = ["ACTIVE", "DISABLED"];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function roleColor(role) {
  return ROLE_COLORS[(role || "").toUpperCase()] ?? "#555";
}

function statusColor(status) {
  return (status || "ACTIVE").toUpperCase() === "ACTIVE" ? "#16A34A" : "#6B7280";
}

function initials(u) {
  const fn = u.firstName ?? u.name?.split(" ")[0] ?? "";
  const ln = u.lastName ?? u.name?.split(" ")[1] ?? "";
  return `${fn[0] ?? ""}${ln[0] ?? ""}`.toUpperCase() || "U";
}

const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  role: "ANALYST",
  department: "",
  phone: "",
  status: "ACTIVE",
};

const fieldStyle = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "var(--bg-surface)",
    "& fieldset": { borderColor: "var(--border-color)" },
    "&:hover fieldset": { borderColor: "#C62828" },
    "&.Mui-focused fieldset": { borderColor: "#C62828" },
  },
  "& input": { color: "var(--text-primary)" },
  "& .MuiSelect-select": { color: "var(--text-primary)" },
  "& .MuiSvgIcon-root": { color: "var(--text-secondary)" },
  "& label": { color: "var(--text-secondary)" },
};

function UserManagementContent() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dialog, setDialog] = useState({ open: false, mode: "create", user: null });
  const [viewUser, setViewUser] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState({ open: false, user: null, deleting: false });
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [snack, setSnack] = useState({ open: false, message: "", severity: "success" });

  const fetchUsers = useCallback((kw = search, role = roleFilter, status = statusFilter) => {
    setLoading(true);
    const params = {};
    if (role !== "ALL") params.role = role;
    if (status !== "ALL") params.status = status;

    const call = kw && kw.trim().length >= 2 ? searchUsers(kw.trim()) : getAllUsers(params);
    call
      .then((data) => {
        let list = Array.isArray(data) ? data : [];
        if (role !== "ALL") {
          list = list.filter((u) => (u.role || "").toUpperCase() === role);
        }
        if (status !== "ALL") {
          list = list.filter((u) => (u.status || "ACTIVE").toUpperCase() === status);
        }
        setUsers(list);
      })
      .catch((err) => {
        setUsers([]);
        const msg = err.response?.data?.message || "Failed to load users.";
        setSnack({ open: true, message: msg, severity: "error" });
      })
      .finally(() => setLoading(false));
  }, [search, roleFilter, statusFilter]);

  useEffect(() => {
    fetchUsers("", "ALL", "ALL");
  }, []);

  const handleSearch = (e) => {
    const v = e.target.value;
    setSearch(v);
    if (v.length === 0 || v.length >= 2) {
      fetchUsers(v, roleFilter, statusFilter);
    }
  };

  const handleRoleFilterChange = (e) => {
    const next = e.target.value;
    setRoleFilter(next);
    fetchUsers(search, next, statusFilter);
  };

  const handleStatusFilterChange = (e) => {
    const next = e.target.value;
    setStatusFilter(next);
    fetchUsers(search, roleFilter, next);
  };

  const openCreate = () => {
    setForm(EMPTY_FORM);
    setFormError("");
    setDialog({ open: true, mode: "create", user: null });
  };

  const openEdit = (user) => {
    const id = user.userId ?? user.id;
    setForm({
      firstName: user.firstName ?? "",
      lastName: user.lastName ?? "",
      email: user.email ?? "",
      password: "",
      role: (user.role ?? "ANALYST").toUpperCase(),
      department: user.department ?? "",
      phone: user.phone ?? "",
      status: (user.status ?? "ACTIVE").toUpperCase(),
    });
    setFormError("");
    setDialog({ open: true, mode: "edit", user: { ...user, id } });
  };

  const closeDialog = () => {
    if (saving) return;
    setDialog({ open: false, mode: "create", user: null });
    setFormError("");
  };

  const validateForm = () => {
    if (!form.firstName.trim() || !form.lastName.trim()) {
      return "First name and last name are required.";
    }
    if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (dialog.mode === "create" && form.password.length < 6) {
      return "Password must be at least 6 characters long.";
    }
    if (dialog.mode === "edit" && form.password && form.password.length < 6) {
      return "New password must be at least 6 characters long.";
    }
    return "";
  };

  const handleSubmit = async () => {
    if (saving) return;
    const validationError = validateForm();
    if (validationError) {
      setFormError(validationError);
      return;
    }

    setFormError("");
    setSaving(true);
    const payload = {
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role,
      department: form.department.trim(),
      phone: form.phone.trim(),
      status: form.status,
      ...(form.password ? { password: form.password } : {}),
    };

    try {
      if (dialog.mode === "create") {
        await createUser(payload);
        setSnack({ open: true, message: "User created successfully!", severity: "success" });
      } else {
        await updateUser(dialog.user.id, payload);
        setSnack({ open: true, message: "User updated successfully!", severity: "success" });
      }
      setDialog({ open: false, mode: "create", user: null });
      fetchUsers(search, roleFilter, statusFilter);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.response ? "Failed to save user." : "Unable to connect to the server. Please try again.");
      setFormError(msg);
      setSnack({ open: true, message: msg, severity: "error" });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (user) => {
    const id = user.userId ?? user.id;
    const currentStatus = (user.status ?? "ACTIVE").toUpperCase();
    const nextStatus = currentStatus === "ACTIVE" ? "DISABLED" : "ACTIVE";
    try {
      const updated = await updateUserStatus(id, nextStatus);
      setViewUser(updated);
      setSnack({
        open: true,
        message: `User ${nextStatus === "ACTIVE" ? "enabled" : "disabled"} successfully.`,
        severity: "success",
      });
      fetchUsers(search, roleFilter, statusFilter);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to update user status.";
      setSnack({ open: true, message: msg, severity: "error" });
    }
  };

  const handleDeleteConfirm = async () => {
    const target = confirmDelete.user;
    if (!target) return;
    const id = target.userId ?? target.id;
    setConfirmDelete((prev) => ({ ...prev, deleting: true }));
    try {
      await deleteUser(id);
      setConfirmDelete({ open: false, user: null, deleting: false });
      setViewUser(null);
      setSnack({ open: true, message: "User deleted successfully.", severity: "success" });
      fetchUsers(search, roleFilter, statusFilter);
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete user.";
      setSnack({ open: true, message: msg, severity: "error" });
      setConfirmDelete((prev) => ({ ...prev, deleting: false }));
    }
  };

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <>
      {/* Search + Filters + Add */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          sx={{
            flex: 1,
            minWidth: 220,
            "& .MuiOutlinedInput-root": { bgcolor: "var(--bg-card)", "& fieldset": { borderColor: "var(--border-color)" } },
            input: { color: "white" },
          }}
          placeholder="Search users..."
          value={search}
          onChange={handleSearch}
          InputProps={{ endAdornment: <SearchIcon sx={{ color: "#888" }} /> }}
        />

        <TextField
          select
          value={roleFilter}
          onChange={handleRoleFilterChange}
          sx={{ width: 150, ...fieldStyle }}
        >
          <MenuItem value="ALL" sx={{ color: "#FFF", bgcolor: "var(--bg-surface)" }}>All Roles</MenuItem>
          {ROLES.map((r) => (
            <MenuItem key={r} value={r} sx={{ color: "#FFF", bgcolor: "var(--bg-surface)" }}>{r}</MenuItem>
          ))}
        </TextField>

        <TextField
          select
          value={statusFilter}
          onChange={handleStatusFilterChange}
          sx={{ width: 150, ...fieldStyle }}
        >
          <MenuItem value="ALL" sx={{ color: "#FFF", bgcolor: "var(--bg-surface)" }}>All Status</MenuItem>
          {STATUSES.map((s) => (
            <MenuItem key={s} value={s} sx={{ color: "#FFF", bgcolor: "var(--bg-surface)" }}>{s}</MenuItem>
          ))}
        </TextField>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openCreate}
          sx={{ bgcolor: "#C62828", px: 3, textTransform: "none", "&:hover": { bgcolor: "#B71C1C" } }}
        >
          Add User
        </Button>
      </Box>

      {/* Table */}
      <Paper sx={{ bgcolor: "var(--bg-card)", borderRadius: 2 }}>
        {loading ? (
          <Box display="flex" justifyContent="center" py={4}><CircularProgress size={28} /></Box>
        ) : users.length === 0 ? (
          <Typography sx={{ color: "var(--text-secondary)", textAlign: "center", py: 4 }}>No users found.</Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Name</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Email</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Role</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Department</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => {
                const id = user.userId ?? user.id;
                const name = `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim() || user.username || "—";
                const status = (user.status ?? "ACTIVE").toUpperCase();
                return (
                  <TableRow
                    key={id}
                    hover
                    onClick={() => setViewUser(user)}
                    sx={{ cursor: "pointer", "&:hover": { bgcolor: "var(--bg-hover)" } }}
                  >
                    <TableCell>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                        <Avatar sx={{ bgcolor: roleColor(user.role), width: 32, height: 32, fontSize: 13, fontWeight: 700 }}>
                          {initials(user)}
                        </Avatar>
                        <Box sx={{ color: "var(--text-primary)", fontWeight: 600 }}>{name}</Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: "var(--text-secondary)" }}>{user.email}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.role}
                        size="small"
                        sx={{ bgcolor: roleColor(user.role), color: "var(--text-primary)", fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell sx={{ color: "var(--text-secondary)" }}>{user.department || "—"}</TableCell>
                    <TableCell>
                      <Chip
                        label={status}
                        size="small"
                        sx={{ bgcolor: statusColor(status), color: "var(--text-primary)", fontWeight: 600 }}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </Paper>

      {/* User Details Dialog */}
      <Dialog
        open={Boolean(viewUser)}
        onClose={() => setViewUser(null)}
        maxWidth="xs"
        fullWidth
        PaperProps={{ sx: { bgcolor: "var(--bg-dialog)", color: "var(--text-primary)", borderRadius: 2 } }}
      >
        {viewUser && (
          <>
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-color)", py: 2, bgcolor: "var(--bg-surface)" }}>
              <Typography variant="h6" fontWeight={700} sx={{ color: "var(--text-primary)" }}>
                User Details
              </Typography>
              <IconButton onClick={() => setViewUser(null)}><CloseIcon sx={{ color: "var(--text-secondary)" }} /></IconButton>
            </DialogTitle>
            <DialogContent sx={{ py: 3, bgcolor: "var(--bg-surface)" }}>
              <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
                <Avatar sx={{ bgcolor: roleColor(viewUser.role), width: 64, height: 64, fontSize: 24, fontWeight: 700, mb: 1.5 }}>
                  {initials(viewUser)}
                </Avatar>
                <Typography variant="h6" fontWeight={700} sx={{ color: "var(--text-primary)" }}>
                  {`${viewUser.firstName ?? ""} ${viewUser.lastName ?? ""}`.trim() || viewUser.username}
                </Typography>
                <Box display="flex" gap={1} mt={0.8}>
                  <Chip label={viewUser.role} size="small" sx={{ bgcolor: roleColor(viewUser.role), color: "#FFF", fontWeight: 600 }} />
                  <Chip label={(viewUser.status ?? "ACTIVE").toUpperCase()} size="small" sx={{ bgcolor: statusColor(viewUser.status), color: "#FFF", fontWeight: 600 }} />
                </Box>
              </Box>

              <Divider sx={{ bgcolor: "var(--bg-hover)", mb: 2.5 }} />

              {[
                { label: "Email", value: viewUser.email },
                { label: "Department", value: viewUser.department || "—" },
                { label: "Phone", value: viewUser.phone || "—" },
                { label: "Status", value: (viewUser.status ?? "ACTIVE").toUpperCase() },
              ].map(({ label, value }) => (
                <Box key={label} mb={1.8}>
                  <Typography sx={{ color: "#888888", fontSize: 12 }}>{label}</Typography>
                  <Typography sx={{ color: "var(--text-primary)", fontWeight: 600, fontSize: 15 }}>{value}</Typography>
                </Box>
              ))}
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2.5, borderTop: "1px solid var(--border-color)", pt: 2, bgcolor: "var(--bg-surface)", justifyContent: "space-between" }}>
              <Box display="flex" gap={1}>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => handleToggleStatus(viewUser)}
                  sx={{ color: "#F59E0B", borderColor: "#F59E0B", textTransform: "none" }}
                >
                  {(viewUser.status ?? "ACTIVE").toUpperCase() === "ACTIVE" ? "Disable" : "Enable"}
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<DeleteOutlineIcon />}
                  onClick={() => setConfirmDelete({ open: true, user: viewUser, deleting: false })}
                  sx={{ color: "#EF4444", borderColor: "#EF4444", textTransform: "none" }}
                >
                  Delete
                </Button>
              </Box>
              <Button
                variant="contained"
                startIcon={<EditIcon />}
                onClick={() => {
                  const target = viewUser;
                  setViewUser(null);
                  openEdit(target);
                }}
                sx={{ bgcolor: "#C62828", textTransform: "none", fontWeight: 600, "&:hover": { bgcolor: "#B71C1C" } }}
              >
                Edit
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* Create/Edit Dialog */}
      <Dialog
        open={dialog.open}
        onClose={closeDialog}
        maxWidth="sm"
        fullWidth
        PaperProps={{ sx: { bgcolor: "var(--bg-card)", color: "var(--text-primary)" } }}
      >
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", bgcolor: "var(--bg-surface)", color: "#B71C1C" }}>
          {dialog.mode === "create" ? "Create New User" : "Edit User"}
          <IconButton onClick={closeDialog}><CloseIcon sx={{ color: "var(--text-secondary)" }} /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 1, bgcolor: "var(--bg-surface)" }}>
          {formError && (
            <Alert severity="error" sx={{ mb: 2, mt: 1, bgcolor: "#2D1616", color: "#FCA5A5" }}>
              {formError}
            </Alert>
          )}
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mt: 1 }}>
            <TextField label="First Name" value={form.firstName} onChange={set("firstName")} sx={fieldStyle} InputLabelProps={{ shrink: true }} required />
            <TextField label="Last Name" value={form.lastName} onChange={set("lastName")} sx={fieldStyle} InputLabelProps={{ shrink: true }} required />
          </Box>
          <TextField fullWidth label="Email" value={form.email} onChange={set("email")} sx={{ ...fieldStyle, mt: 2 }} InputLabelProps={{ shrink: true }} required />
          <TextField
            fullWidth
            label={dialog.mode === "create" ? "Password" : "New Password (leave blank to keep current)"}
            type="password"
            value={form.password}
            onChange={set("password")}
            sx={{ ...fieldStyle, mt: 2 }}
            InputLabelProps={{ shrink: true }}
            required={dialog.mode === "create"}
          />
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mt: 2 }}>
            <TextField select label="Role" value={form.role} onChange={set("role")} sx={fieldStyle} InputLabelProps={{ shrink: true }}>
              {ROLES.map((r) => <MenuItem key={r} value={r} sx={{ color: "#FFF", bgcolor: "var(--bg-surface)" }}>{r}</MenuItem>)}
            </TextField>
            <TextField select label="Status" value={form.status} onChange={set("status")} sx={fieldStyle} InputLabelProps={{ shrink: true }}>
              {STATUSES.map((s) => <MenuItem key={s} value={s} sx={{ color: "#FFF", bgcolor: "var(--bg-surface)" }}>{s}</MenuItem>)}
            </TextField>
          </Box>
          <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2, mt: 2 }}>
            <TextField label="Department" value={form.department} onChange={set("department")} sx={fieldStyle} InputLabelProps={{ shrink: true }} />
            <TextField label="Phone" value={form.phone} onChange={set("phone")} sx={fieldStyle} InputLabelProps={{ shrink: true }} />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, bgcolor: "var(--bg-surface)" }}>
          <Button onClick={closeDialog} disabled={saving} sx={{ color: "var(--text-secondary)", textTransform: "none" }}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleSubmit}
            disabled={saving}
            sx={{ bgcolor: "#C62828", textTransform: "none", "&:hover": { bgcolor: "#B71C1C" } }}
          >
            {saving ? <CircularProgress size={18} color="inherit" /> : dialog.mode === "create" ? "Create User" : "Save Changes"}
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={confirmDelete.open}
        title="Delete User?"
        message={`Are you sure you want to delete ${confirmDelete.user?.email ?? "this user"}? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={confirmDelete.deleting}
        onCancel={() => setConfirmDelete({ open: false, user: null, deleting: false })}
        onConfirm={handleDeleteConfirm}
      />

      <Snackbar
        open={snack.open}
        autoHideDuration={4000}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snack.severity} onClose={() => setSnack((s) => ({ ...s, open: false }))}>
          {snack.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default UserManagementContent;
