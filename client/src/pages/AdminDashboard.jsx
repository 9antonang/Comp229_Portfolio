import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminDashboard() {
  const { user, authenticatedFetch } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("");

  async function load() {
    const [contactResponse, userResponse] = await Promise.all([
      authenticatedFetch("/api/contacts"),
      authenticatedFetch("/api/users")
    ]);
    const contactData = await contactResponse.json();
    const userData = await userResponse.json();
    if (contactResponse.ok) setContacts(contactData);
    if (userResponse.ok) setUsers(userData);
  }

  useEffect(() => {
    if (user?.role === "admin") load();
  }, [user]);

  async function removeContact(id) {
    if (!window.confirm("Delete this contact submission?")) return;
    const response = await authenticatedFetch(`/api/contacts/${id}`, { method: "DELETE" });
    if (response.ok) {
      setContacts((current) => current.filter((item) => item._id !== id));
    } else {
      setStatus("Unable to delete contact.");
    }
  }

  if (user?.role !== "admin") return <Navigate to="/signin" replace />;

  return (
    <div className="page-content">
      <h1>Admin Dashboard</h1>
      {status && <p role="status">{status}</p>}
      <section>
        <h2>Contact Submissions ({contacts.length})</h2>
        <div className="card-grid">
          {contacts.map((item) => (
            <article className="content-card" key={item._id}>
              <h3>{item.firstname} {item.lastname}</h3>
              <p><a href={`mailto:${item.email}`}>{item.email}</a></p>
              {item.message && <p>{item.message}</p>}
              <button type="button" onClick={() => removeContact(item._id)}>Delete</button>
            </article>
          ))}
          {!contacts.length && <p>No contact submissions.</p>}
        </div>
      </section>
      <section>
        <h2>Registered Users ({users.length})</h2>
        <div className="card-grid">
          {users.map((item) => (
            <article className="content-card" key={item._id}>
              <h3>{item.name}</h3>
              <p>{item.email}</p>
              <p><strong>Role:</strong> {item.role}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
