import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ComplaintCard from "../components/ComplaintCard";
import ComplaintFilters from "../components/ComplaintFilters";
import Pagination from "../components/Pagination";
import { deleteComplaintApi, listComplaintsApi, updateComplaintStatusApi } from "../services/complaintService";

const initialFilters = {
  search: "",
  status: "",
  location: "",
  startDate: "",
  endDate: "",
};

function AdminDashboardPage() {
  const [complaints, setComplaints] = useState([]);
  const [filters, setFilters] = useState(initialFilters);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });
  const [loading, setLoading] = useState(false);

  const loadComplaints = async (page = 1, activeFilters = filters) => {
    try {
      setLoading(true);
      const data = await listComplaintsApi({ page, limit: 8, ...activeFilters });
      setComplaints(data.complaints);
      setPagination(data.pagination);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints(1, filters);
    const poll = setInterval(() => loadComplaints(pagination.page || 1, filters), 15000);
    return () => clearInterval(poll);
  }, []);

  const applyFilters = (newFilters) => {
    setFilters(newFilters);
    loadComplaints(1, newFilters);
  };

  const handleStatusUpdate = async (id, status) => {
    try {
      await updateComplaintStatusApi(id, status);
      toast.success("Status updated");
      loadComplaints(pagination.page, filters);
    } catch (error) {
      toast.error(error.response?.data?.message || "Status update failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;
    try {
      await deleteComplaintApi(id);
      toast.success("Complaint deleted");
      loadComplaints(pagination.page, filters);
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold text-slate-800">Authority Dashboard</h1>
        <p className="text-sm text-slate-500">Fast complaint triage, tracking, and resolution</p>
      </div>

      <ComplaintFilters filters={filters} onApply={applyFilters} />

      {loading ? (
        <p className="text-slate-500">Loading complaints...</p>
      ) : complaints.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">No complaints found for selected filters.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {complaints.map((complaint) => (
            <ComplaintCard key={complaint._id} complaint={complaint} isAdmin onStatusChange={handleStatusUpdate} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <Pagination page={pagination.page} pages={pagination.pages} onPageChange={(next) => loadComplaints(next, filters)} />
    </div>
  );
}

export default AdminDashboardPage;
