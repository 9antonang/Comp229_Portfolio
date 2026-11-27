import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SignIn() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [status, setStatus] = useState("");
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setStatus("Signing in...");
    try {
      const response = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to sign in");
      saveSession(result.token, result.user);
      navigate(result.user.role === "admin" ? "/admin" : "/");
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <div className="page-content auth-layout">
      <form className="data-form" onSubmit={submit}>
        <h1>Sign In</h1>
        <label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
        <label>Password<input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></label>
        <button type="submit" className="primary-button">Sign in</button>
        {status && <p role="status">{status}</p>}
        <p>No account? <Link to="/signup">Sign up</Link></p>
      </form>
    </div>
  );
}
