const Alert = ({ type = "info", title, message, children }) => {
  const palette = {
    success: "bg-green-50 border-green-200 text-green-800",
    error: "bg-rose-50 border-rose-200 text-rose-800",
    warning: "bg-amber-50 border-amber-200 text-amber-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
  };
  const styles = palette[type] || palette.info;

  return (
    <div className={`rounded-lg border px-4 py-3 text-sm ${styles}`}>
      {title ? <p className="font-medium">{title}</p> : null}
      {message ? <p className="mt-1 text-sm">{message}</p> : null}
      {children}
    </div>
  );
};

export default Alert;


