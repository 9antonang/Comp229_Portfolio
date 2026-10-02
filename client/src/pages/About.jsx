import React from "react";
import profile from "../assets/profile.jpg";

function About() {
  return (
    <section className="page-content">
      <h1>About Me</h1>
      <img
        src={profile}
        alt="My portrait"
        style={{ width: "200px", borderRadius: "8px" }}
      />
      <p>
        My name is Anton Ang. I am a software engineering student AI.
      </p>
      <a href="/assets/resume.pdf" target="_blank" rel="noopener noreferrer">
        View my resume (PDF)
      </a>
    </section>
  );
}

export default About;
