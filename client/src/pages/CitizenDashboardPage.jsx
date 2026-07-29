import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import ComplaintForm from "../components/ComplaintForm";
import ComplaintCard from "../components/ComplaintCard";
import Pagination from "../components/Pagination";
import { createComplaintApi, listComplaintsApi } from "../services/complaintService";

function CitizenDashboardPage() {
  const [complaints, setComplaints] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0, limit: 10 });
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const loadComplaints = async (page = 1) => {
    try {
      setLoading(true);
      const data = await listComplaintsApi({ page, limit: 6, mine: true });
      setComplaints(data.complaints);
      setPagination(data.pagination);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints(1);
    const poll = setInterval(() => loadComplaints(pagination.page || 1), 20000);
    return () => clearInterval(poll);
  }, []);

  const handleSubmit = async (formData) => {
    try {
      setSubmitLoading(true);
      await createComplaintApi(formData);
      toast.success("Complaint submitted successfully");
      loadComplaints(1);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit complaint");
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <ComplaintForm onSubmit={handleSubmit} loading={submitLoading} />
      </div>

      <div className="space-y-4 lg:col-span-2">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">My Complaints</h2>
          <span className="text-sm text-slate-500">Total: {pagination.total}</span>
        </div>

        {loading ? (
          <p className="text-slate-500">Loading complaints...</p>
        ) : complaints.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">No complaints submitted yet.</p>
        ) : (
          complaints.map((complaint) => <ComplaintCard key={complaint._id} complaint={complaint} />)
        )}

        <Pagination page={pagination.page} pages={pagination.pages} onPageChange={loadComplaints} />
      </div>
    </div>
  );
}

export default CitizenDashboardPage;
