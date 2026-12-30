import { useState, useEffect } from "react";
import {
  Paper, Box, TextField, MenuItem,
  Table, TableHead, TableBody, TableRow, TableCell,
  Chip, CircularProgress, Typography, Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getAnalystIncidents } from "../../services/incidentService";

function severityChip(severity) {
  const s = (severity || "").toUpperCase();
  const colorMap = {
    CRITICAL: "#E53935",
    HIGH: "#EF6C00",
    MEDIUM: "#F9A825",
    LOW: "#22C55E",
  };
  return (
    <Chip
      label={severity}
      size="small"
      sx={{ bgcolor: colorMap[s] ?? "#555", color: "var(--text-primary)", fontWeight: 600 }}
    />
  );
}

function timeAgo(dateStr) {
  if (!dateStr) return "—";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function statusChip(status) {
  const s = (status || "ASSIGNED").toUpperCase();
  let bg = "#D97706";
  if (s === "RESOLVED" || s === "CLOSED" || s === "READY_TO_CLOSE") bg = "#16A34A";
  else if (s === "IN_PROGRESS" || s === "INVESTIGATING") bg = "#2563EB";

  return (
    <Chip
      label={status || "ASSIGNED"}
      size="small"
      sx={{ bgcolor: bg, color: "var(--text-primary)", fontWeight: 600 }}
    />
  );
}

function AssignedIncidentsContent() {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All priority");

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (severityFilter !== "All priority") params.severity = severityFilter;

    setLoading(true);
    getAnalystIncidents(params)
      .then((data) => setIncidents(Array.isArray(data) ? data : []))
      .catch(() => setIncidents([]))
      .finally(() => setLoading(false));
  }, [search, severityFilter]);

  const fieldStyle = {
    "& .MuiOutlinedInput-root": {
      bgcolor: "var(--bg-card)",
      color: "var(--text-primary)",
      "& fieldset": { borderColor: "var(--border-color)" },
      "&:hover fieldset": { borderColor: "#6750F5" },
      "&.Mui-focused fieldset": { borderColor: "#6750F5" },
    },
    "& input::placeholder": { color: "var(--text-secondary)", opacity: 1 },
    "& .MuiSvgIcon-root": { color: "var(--text-primary)" },
  };

  const openIncidentDetails = (incident) => {
    const id = incident.incidentId ?? incident.id;
    navigate(`/analyst/incident-details/${id}`, { state: { incidentId: id, incidentTitle: incident.title } });
  };

  const openInvestigation = (incident) => {
    const id = incident.incidentId ?? incident.id;
    navigate(`/analyst/investigation/${id}`, { state: { incidentId: id, incidentTitle: incident.title } });
  };

  return (
    <>
      {/* Search & Filter */}
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search incidents..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={fieldStyle}
        />

        <TextField
          select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          sx={{ width: 180, ...fieldStyle }}
        >
          <MenuItem value="All priority">All priority</MenuItem>
          <MenuItem value="CRITICAL">Critical</MenuItem>
          <MenuItem value="HIGH">High</MenuItem>
          <MenuItem value="MEDIUM">Medium</MenuItem>
          <MenuItem value="LOW">Low</MenuItem>
        </TextField>
      </Box>

      {/* Table */}
      <Paper elevation={0} sx={{ bgcolor: "var(--bg-card)", borderRadius: 2, overflow: "hidden" }}>
        {loading ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress size={28} />
          </Box>
        ) : incidents.length === 0 ? (
          <Typography sx={{ color: "var(--text-secondary)", textAlign: "center", py: 4 }}>
            No assigned incidents found.
          </Typography>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "var(--text-secondary)" }}>ID</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Title</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>System</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Severity</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Status</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Assigned</TableCell>
                <TableCell sx={{ color: "var(--text-secondary)" }}>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {incidents.map((incident) => {
                const id = incident.incidentId ?? incident.id;
                const statusStr = (incident.status || "ASSIGNED").toUpperCase();
                const isResolved = ["RESOLVED", "CLOSED", "READY_TO_CLOSE"].includes(statusStr);

                return (
                  <TableRow
                    key={id}
                    hover
                    sx={{ cursor: "pointer", "&:hover": { bgcolor: "var(--bg-hover)" } }}
                    onClick={() => openIncidentDetails(incident)}
                  >
                    <TableCell sx={{ color: "var(--text-secondary)" }}>
                      #INC-{id}
                    </TableCell>
                    <TableCell sx={{ color: "var(--text-primary)", fontWeight: 600 }}>
                      {incident.title}
                    </TableCell>
                    <TableCell sx={{ color: "var(--text-secondary)" }}>
                      {incident.affectedSystem ?? incident.category ?? "—"}
                    </TableCell>
                    <TableCell>{severityChip(incident.severity)}</TableCell>
                    <TableCell>{statusChip(incident.status)}</TableCell>
                    <TableCell sx={{ color: "var(--text-secondary)" }}>
                      {timeAgo(incident.assignedAt ?? incident.createdAt)}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Box display="flex" gap={1}>
                        <Button
                          size="small" variant="outlined"
                          onClick={() => openInvestigation(incident)}
                          sx={{ color: "var(--text-primary)", borderColor: "var(--border-color)", textTransform: "none",
                            "&:hover": { borderColor: "#6750F5" } }}
                        >
                          Investigate
                        </Button>
                        {!isResolved && (
                          <Button
                            size="small" variant="outlined"
                            onClick={() => navigate(`/analyst/resolution/${id}`, {
                              state: { incidentId: id, incidentTitle: incident.title }
                            })}
                            sx={{ color: "#4ADE80", borderColor: "#4ADE80", textTransform: "none",
                              "&:hover": { borderColor: "#22C55E" } }}
                          >
                            Resolve
                          </Button>
                        )}
                      </Box>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}
      </Paper>
    </>
  );
}


export default AssignedIncidentsContent;