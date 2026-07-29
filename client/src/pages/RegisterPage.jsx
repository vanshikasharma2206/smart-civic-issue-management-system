import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "citizen" });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await register(form);
      toast.success("Registration successful");
      navigate(data.user.role === "admin" ? "/admin" : "/citizen", { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto mt-8 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="mb-1 text-2xl font-bold text-slate-800">Create Account</h1>
      <p className="mb-6 text-sm text-slate-500">Join and help improve your city faster.</p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input name="name" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Full name" value={form.name} onChange={onChange} required />
        <input name="email" type="email" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Email" value={form.email} onChange={onChange} required />
        <input name="password" type="password" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="Password (min 6 chars)" value={form.password} onChange={onChange} required />
        <select name="role" value={form.role} onChange={onChange} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">
          <option value="citizen">Citizen</option>
          <option value="admin">Authority (Admin)</option>
        </select>
        <button disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">{loading ? "Creating account..." : "Register"}</button>
      </form>

      <p className="mt-5 text-sm text-slate-600">Already registered? <Link to="/login" className="font-medium text-blue-600 hover:underline">Login</Link></p>
    </section>
  );
}

export default RegisterPage;
