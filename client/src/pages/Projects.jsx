import { useEffect, useState } from "react";
import blinddog from "../assets/blinddog.jpg";
import calculator from "../assets/calculator.jpg";
import portfolio from "../assets/hero.png";
import { useAuth } from "../context/AuthContext";

const empty = { title: "", firstname: "", lastname: "", email: "", completion: "", description: "" };

function Projects() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [status, setStatus] = useState("");
  const { user, authenticatedFetch } = useAuth();

  async function load() {
    try {
      const response = await fetch("/api/projects");
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to load projects.");
      setItems(data);
    } catch (error) {
      setStatus(error.message);
    }
  }

  useEffect(() => { load(); }, []);

  async function submit(event) {
    event.preventDefault();
    setStatus("Saving...");
    try {
      const response = await authenticatedFetch(editing ? `/api/projects/${editing}` : "/api/projects", {
        method: editing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to save project.");
      setForm(empty);
      setEditing(null);
      setStatus("Project saved.");
      await load();
    } catch (error) {
      setStatus(error.message);
    }
  }

  async function remove(id) {
    if (!window.confirm("Delete this project?")) return;
    try {
      const response = await authenticatedFetch(`/api/projects/${id}`, { method: "DELETE" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to delete project.");
      await load();
    } catch (error) {
      setStatus(error.message);
    }
  }

  return (
    <div className="page-content">
      <h1>My Projects</h1>
      <div className="card-grid">
        <article className="content-card">
          <h2>BlindDog Python Reflex Agent</h2>
          <img className="project-image" src={blinddog} alt="BlindDog Python simulation output" loading="lazy" decoding="async" />
          <p>A Python simulation demonstrating a simple reflex agent. The BlindDog makes decisions based on its environment, performing actions such as moving, barking, eating, and drinking.</p>
        </article>
        <article className="content-card">
          <h2>Java Employee Salary Calculator</h2>
          <img className="project-image" src={calculator} alt="Java Employee Salary Calculator in Eclipse" loading="lazy" decoding="async" />
          <p>A Java console application that calculates average salary, bonuses, and employee count using arrays, static methods, and method overloading.</p>
        </article>
        <article className="content-card">
          <h2>React Portfolio Website</h2>
          <img className="project-image" src={portfolio} alt="Portfolio project graphic" loading="lazy" decoding="async" />
          <p>A multi-page portfolio website built with React and Vite. It includes a navigation bar, custom pages, and a contact form.</p>
        </article>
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
      </div>
      {user?.role === "admin" && (
        <form className="data-form" onSubmit={submit}>
          <h2>{editing ? "Edit Project" : "Add Project"}</h2>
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
      {!user && status && <p role="status">{status}</p>}
    </div>
  );
}

export default Projects;
