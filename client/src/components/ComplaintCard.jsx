import { formatDistanceToNow } from "date-fns";
import StatusBadge from "./StatusBadge";

function ComplaintCard({ complaint, isAdmin = false, onStatusChange, onDelete }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-semibold text-slate-800">{complaint.title}</h3>
        <StatusBadge status={complaint.status} />
      </div>

      <p className="mb-3 text-sm leading-6 text-slate-700">{complaint.description}</p>

      <div className="mb-3 space-y-1 text-xs text-slate-500">
        <p><span className="font-semibold text-slate-700">Location:</span> {complaint.location?.address}</p>
        <p><span className="font-semibold text-slate-700">Reported:</span> {formatDistanceToNow(new Date(complaint.createdAt), { addSuffix: true })}</p>
        <p><span className="font-semibold text-slate-700">Reporter:</span> {complaint.createdBy?.name || "N/A"}</p>
      </div>

      {complaint.imageUrl && (
        <a href={complaint.imageUrl} target="_blank" rel="noreferrer">
          <img src={complaint.imageUrl} alt={complaint.title} className="mb-3 h-52 w-full rounded-lg object-cover" />
        </a>
      )}

      {isAdmin && (
        <div className="flex flex-wrap gap-2">
          <select
            value={complaint.status}
            onChange={(e) => onStatusChange(complaint._id, e.target.value)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="pending">Pending</option>
            <option value="in_progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
          <button
            onClick={() => onDelete(complaint._id)}
            className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-rose-500"
          >
            Delete
          </button>
        </div>
      )}
    </article>
  );
}

export default ComplaintCard;
