import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/api";

const FIELDS = [
  ["username", "text", "Your name"],
  ["email", "email", "Email"],
  ["password", "password", "Password (8+ characters)"],
];

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await registerUser(form);
      localStorage.setItem("token", res.data.token);
      navigate("/avatar");
    } catch (err) {
      setError(err.response?.data?.message || "Could not reach the server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 text-white">
      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
        <h1 className="text-4xl font-light text-center">Create your account</h1>
        {FIELDS.map(([key, type, label]) => (
          <input key={key} type={type} placeholder={label} aria-label={label} required
            value={form[key]}
            onChange={(e) => setForm({ ...form, [key]: e.target.value })}
            className="rounded-full bg-white/5 border border-white/10 px-5 py-3 outline-none focus:border-violet-400" />
        ))}
        {error && <p className="text-red-300 text-sm text-center">{error}</p>}
        <button disabled={loading} className="rounded-full bg-white text-slate-950 py-3 font-semibold disabled:opacity-50">
          {loading ? "Creating..." : "Sign up"}
        </button>
        <Link to="/login" className="text-sm text-center text-white/50">Already have an account? Log in</Link>
      </form>
    </div>
  );
}