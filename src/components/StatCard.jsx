const StatCard = ({ label, value, helper }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <p className="text-sm uppercase tracking-wide text-slate-500">{label}</p>
    <p className="mt-2 text-3xl font-semibold text-slate-900">{value}</p>
    {helper ? (
      <p className="mt-1 text-sm text-slate-500">
        {helper}
      </p>
    ) : null}
  </div>
);

export default StatCard;


