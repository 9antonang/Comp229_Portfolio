// Home.jsx
import resume from "/Anton_Resume.pdf";
import profile from "../assets/profile.jpg";

function Home() {
  return (
    <div className="page-content home-page">
      <h1>Hi, I'm Anton Ang</h1>

      <p>
        I am a Software Engineering student at Centennial College, interested in
        web development, Java, and Python.
      </p>
      <p>
        This portfolio brings together my projects, education, services, and ways to get in touch.
      </p>

      <img
        src={profile}
        alt="Profile"
        className="profile-photo"
        style={{
          width: "200px",
          borderRadius: "50%",
          marginTop: "1rem",
          display: "block",
          objectFit: "cover"
        }}
      />

      <div style={{ marginTop: "1.5rem" }}>
        <a
          href={resume}
          download
          className="primary-button"
          style={{
            padding: "0.75rem 1.5rem",
            backgroundColor: "var(--accent)",
            color: "#fffdf8",
            textDecoration: "none",
            borderRadius: "5px",
            fontWeight: "bold"
          }}
        >
          Download Resume
        </a>
      </div>
    </div>
  );
}

export default Home;
