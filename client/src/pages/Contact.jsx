// Contact.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Contact() {
  const navigate = useNavigate();
  const [contactFormData, setContactFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  function handleContactFieldChange(event) {
    setContactFormData({
      ...contactFormData,
      [event.target.name]: event.target.value,
    });
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    navigate("/");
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
          name="firstName"
          placeholder="First Name"
          onChange={handleContactFieldChange}
          style={inputStyle}
          required
        />

        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleContactFieldChange}
          style={inputStyle}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleContactFieldChange}
          style={inputStyle}
          required
        />

        <input
          name="phone"
          placeholder="Phone"
          onChange={handleContactFieldChange}
          style={inputStyle}
        />

        <textarea
          name="message"
          placeholder="Message"
          rows="4"
          onChange={handleContactFieldChange}
          style={inputStyle}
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
      </form>
    </div>
  );
}

export default Contact;
