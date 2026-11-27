import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function SignUp() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [status, setStatus] = useState("");
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setStatus("Creating account...");
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to sign up");
      saveSession(result.token, result.user);
      navigate("/");
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <div className="page-content auth-layout">
      <form className="data-form" onSubmit={submit}>
        <h1>Sign Up</h1>
        <label>Name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required /></label>
        <label>Email<input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required /></label>
        <label>Password<input type="password" minLength="6" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} required /></label>
        <button type="submit" className="primary-button">Create account</button>
        {status && <p role="status">{status}</p>}
        <p>Already have an account? <Link to="/signin">Sign in</Link></p>
      </form>
    </div>
  );
}
