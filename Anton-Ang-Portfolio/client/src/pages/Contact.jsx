import { useState } from "react";

function Contact() {
  const [contactFormData, setContactFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });

  function handleContactFieldChange(event) {
    setContactFormData({
      ...contactFormData,
      [event.target.name]: event.target.value,
    });
  }

  async function handleContactSubmit(event) {
    event.preventDefault();
    setStatus({ type: "", message: "Sending..." });
    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactFormData),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to send your message.");
      setContactFormData({ firstname: "", lastname: "", email: "", message: "" });
      setStatus({ type: "success", message: "Thanks! Your contact details were submitted." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  }

  const containerStyle = {
    padding: "4rem 0 5rem",
    display: "flex",
    justifyContent: "center",
  };

  const formStyle = {
    width: "100%",
    maxWidth: "400px",
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const inputStyle = {
    padding: "0.5rem",
    borderRadius: "5px",
    border: "1px solid #ccc",
  };

  return (
    <div className="page-content" style={containerStyle}>
      <form onSubmit={handleContactSubmit} style={formStyle}>
        <h1>Contact Me</h1>
        <input
          name="firstname"
          placeholder="First Name"
          value={contactFormData.firstname}
          onChange={handleContactFieldChange}
          style={inputStyle}
          required
        />
        <input
          name="lastname"
          placeholder="Last Name"
          value={contactFormData.lastname}
          onChange={handleContactFieldChange}
          style={inputStyle}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={contactFormData.email}
          onChange={handleContactFieldChange}
          style={inputStyle}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          value={contactFormData.message}
          onChange={handleContactFieldChange}
          style={{ ...inputStyle, minHeight: "120px", resize: "vertical" }}
          required
        />
        <button
          type="submit"
          style={{
            padding: "0.75rem",
            backgroundColor: "var(--accent)",
            color: "#fffdf8",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Send
        </button>
        {status.message && (
          <p role="status" style={{ color: status.type === "error" ? "#b42318" : "inherit" }}>
            {status.message}
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;
