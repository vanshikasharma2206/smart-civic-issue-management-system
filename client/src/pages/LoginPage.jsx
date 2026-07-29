import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await login({ email, password });
      toast.success("Logged in successfully");
      const fallback = data.user.role === "admin" ? "/admin" : "/citizen";
      navigate(location.state?.from?.pathname || fallback, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto mt-8 w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="mb-1 text-2xl font-bold text-slate-800">Welcome Back</h1>
      <p className="mb-6 text-sm text-slate-500">Login to report and track civic problems.</p>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button disabled={loading} className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-60">{loading ? "Logging in..." : "Login"}</button>
      </form>

      <p className="mt-5 text-sm text-slate-600">New user? <Link to="/register" className="font-medium text-blue-600 hover:underline">Create account</Link></p>
    </section>
  );
}

export default LoginPage;
