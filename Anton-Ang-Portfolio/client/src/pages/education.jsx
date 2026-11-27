import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const empty = { title: "", firstname: "", lastname: "", email: "", completion: "", description: "" };

export default function Education() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [status, setStatus] = useState("");
  const { user, authenticatedFetch } = useAuth();

  async function load() {
    const response = await fetch("/api/educations");
    const data = await response.json();
    if (response.ok) setItems(data);
  }
  useEffect(() => { load(); }, []);

  async function submit(event) {
    event.preventDefault();
    const response = await authenticatedFetch(editing ? `/api/educations/${editing}` : "/api/educations", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const result = await response.json();
    if (!response.ok) { setStatus(result.message || "Unable to save"); return; }
    setForm(empty); setEditing(null); setStatus("Education saved.");
    await load();
  }

  async function remove(id) {
    if (!window.confirm("Delete this qualification?")) return;
    const response = await authenticatedFetch(`/api/educations/${id}`, { method: "DELETE" });
    if (response.ok) await load();
  }

  return (
    <div className="page-content">
      <h1>Education</h1>
      {user?.role === "admin" && (
        <form className="data-form" onSubmit={submit}>
          <h2>{editing ? "Edit Qualification" : "Add Qualification"}</h2>
          {Object.keys(empty).map((key) => (
            <label key={key}>{key[0].toUpperCase() + key.slice(1)}
              {key === "description"
                ? <textarea value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} required />
                : <input type={key === "completion" ? "date" : key === "email" ? "email" : "text"} value={form[key]} onChange={(event) => setForm({ ...form, [key]: event.target.value })} required />}
            </label>
          ))}
          <button type="submit" className="primary-button">{editing ? "Update" : "Create"}</button>
          {editing && <button type="button" onClick={() => { setEditing(null); setForm(empty); }}>Cancel</button>}
          {status && <p role="status">{status}</p>}
        </form>
      )}
      <div className="card-grid">
        {items.map((item) => (
          <article className="content-card" key={item._id}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            {item.completion && <p><strong>Completed:</strong> {new Date(item.completion).toLocaleDateString()}</p>}
            {user?.role === "admin" && (
              <div className="card-actions">
                <button type="button" onClick={() => { setEditing(item._id); setForm({ ...item, completion: item.completion?.slice(0, 10) }); }}>Edit</button>
                <button type="button" onClick={() => remove(item._id)}>Delete</button>
              </div>
            )}
          </article>
        ))}
        {!items.length && <p>No qualifications have been added yet.</p>}
      </div>
    </div>
  );
}
