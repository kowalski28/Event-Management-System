const LoadingSpinner = ({ label = "Loading..." }) => (
  <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
    <span className="h-3 w-3 animate-spin rounded-full border-2 border-brand border-t-transparent" />
    {label}
  </div>
);

export default LoadingSpinner;


