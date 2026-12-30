import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";

function ConfirmDialog({
  open,
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmLabel = "Confirm",
  confirmColor = "#C62828",
  loading = false,
  onCancel,
  onConfirm,
}) {
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onCancel}
      maxWidth="xs"
      fullWidth
      PaperProps={{ sx: { bgcolor: "var(--bg-surface)", color: "var(--text-primary)", border: "1px solid var(--border-color)" } }}
    >
      <DialogTitle sx={{ fontWeight: 700, color: "var(--text-primary)", pb: 1 }}>
        {title}
      </DialogTitle>
      <DialogContent>
        <Typography sx={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6 }}>
          {message}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button
          onClick={onCancel}
          disabled={loading}
          sx={{ color: "var(--text-secondary)", textTransform: "none" }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={onConfirm}
          disabled={loading}
          sx={{
            bgcolor: confirmColor,
            textTransform: "none",
            fontWeight: 600,
            "&:hover": { bgcolor: "#B71C1C" },
          }}
        >
          {loading ? <CircularProgress size={18} color="inherit" /> : confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default ConfirmDialog;
