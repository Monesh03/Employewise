export function Button({
  children,
  variant,
  color,
  startIcon,
  className = "",
  ...props
}) {
  const styles = [
    "button",
    variant === "contained" && "primary",
    color === "error" && "danger",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button {...props} className={styles}>
      {startIcon}
      {children}
    </button>
  );
}

export function IconButton({ children, className = "", ...props }) {
  return (
    <button {...props} className={`icon-button ${className}`}>
      {children}
    </button>
  );
}

export function Avatar({ children, style, ...props }) {
  return (
    <span {...props} className="avatar" style={style}>
      {children}
    </span>
  );
}

export function Spinner() {
  return <span className="spinner" aria-label="Loading" />;
}

export function Alert({ children, severity = "error", className = "" }) {
  return <div className={`alert ${severity} ${className}`}>{children}</div>;
}

export function Dialog({ open, children, onClose, className = "" }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        className={`modal ${className}`}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export function DialogTitle({ children }) {
  return <div className="dialog-title">{children}</div>;
}
export function DialogContent({ children }) {
  return <div className="dialog-content">{children}</div>;
}
export function DialogText({ children }) {
  return <div className="dialog-text">{children}</div>;
}
export function DialogActions({ children }) {
  return <div className="dialog-actions">{children}</div>;
}

export function TextField({ label, error, helperText, ...props }) {
  return (
    <label className="input-group">
      <span>{label}</span>
      <input {...props} className={error ? "invalid" : ""} />
      {helperText && <small>{helperText}</small>}
    </label>
  );
}
