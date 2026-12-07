import { useState } from "react";

const emptyContactForm = {
  firstname: "",
  lastname: "",
  email: "",
  message: "",
};

function Contact() {
  const [contactFormData, setContactFormData] = useState(emptyContactForm);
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
      setContactFormData(emptyContactForm);
      setStatus({ type: "success", message: "Thanks! Your contact details were submitted." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  }

  return (
    <div className="page-content auth-layout">
      <form className="data-form contact-form" onSubmit={handleContactSubmit}>
        <h1>Contact Me</h1>
        <label>
          First name
          <input
            name="firstname"
            autoComplete="given-name"
            value={contactFormData.firstname}
            onChange={handleContactFieldChange}
            required
          />
        </label>
        <label>
          Last name
          <input
            name="lastname"
            autoComplete="family-name"
            value={contactFormData.lastname}
            onChange={handleContactFieldChange}
            required
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={contactFormData.email}
            onChange={handleContactFieldChange}
            required
          />
        </label>
        <label>
          Message
          <textarea
            name="message"
            value={contactFormData.message}
            onChange={handleContactFieldChange}
            required
          />
        </label>
        <button type="submit" className="primary-button">
          Send
        </button>
        {status.message && (
          <p role="status" className={status.type === "error" ? "form-error" : "form-success"}>
            {status.message}
          </p>
        )}
      </form>
    </div>
  );
}

export default Contact;
