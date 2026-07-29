const STATUS_LABELS = {
  pending: "Pending",
  in_progress: "In Progress",
  resolved: "Resolved",
};

const STATUS_CLASSES = {
  pending: "bg-amber-100 text-amber-800 border border-amber-200",
  in_progress: "bg-blue-100 text-blue-800 border border-blue-200",
  resolved: "bg-emerald-100 text-emerald-800 border border-emerald-200",
};

function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_CLASSES[status] || "bg-slate-100 text-slate-700 border border-slate-200"}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}

export default StatusBadge;
