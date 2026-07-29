import { useState } from "react";

function ComplaintFilters({ filters, onApply }) {
  const [local, setLocal] = useState(filters);
  const update = (key, value) => setLocal((prev) => ({ ...prev, [key]: value }));

  return (
    <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-5">
      <input value={local.search} onChange={(e) => update("search", e.target.value)} placeholder="Search title/description" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <select value={local.status} onChange={(e) => update("status", e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
        <option value="">All status</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="resolved">Resolved</option>
      </select>
      <input value={local.location} onChange={(e) => update("location", e.target.value)} placeholder="Filter by location" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <input type="date" value={local.startDate} onChange={(e) => update("startDate", e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <input type="date" value={local.endDate} onChange={(e) => update("endDate", e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <button type="button" onClick={() => onApply(local)} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700 md:col-span-5">Apply Filters</button>
    </div>
  );
}

export default ComplaintFilters;
