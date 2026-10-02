// Projects.jsx
// Projects with descriptions and your real images.

import blinddog from "../assets/blinddog.jpg";
import calculator from "../assets/calculator.jpg";
import portfolio from "../assets/hero.png";


function Projects() {
  return (
    <div className="page-content">
      <h1>My Projects</h1>

      {/* Project 1 - BlindDog Python */}
      <div style={{ marginTop: "2rem" }}>
        <h2>BlindDog Python Reflex Agent</h2>

        <img
          src={blinddog}
          alt="BlindDog Python Project"
          style={{ width: "300px", borderRadius: "10px", marginTop: "1rem" }}
        />

        <p style={{ marginTop: "1rem" }}>
          A Python simulation demonstrating a simple reflex agent. The BlindDog
          makes decisions based on its environment, performing actions such as
          moving, barking, eating, and drinking. This project shows my ability to
          write Python logic, conditionals, and agent-based behavior.
        </p>
      </div>

      {/* Project 2 - Java Employee Calculator */}
      <div style={{ marginTop: "2rem" }}>
        <h2>Java Employee Salary Calculator</h2>

        <img
          src={calculator}
          alt="Java Employee Calculator"
          style={{ width: "300px", borderRadius: "10px", marginTop: "1rem" }}
        />

        <p style={{ marginTop: "1rem" }}>
          A Java console application that calculates average salary, bonuses, and
          employee count using arrays, static methods, and method overloading.
          This project demonstrates my understanding of Java fundamentals and OOP
          concepts.
        </p>
      </div>

      {/* Project 3 - React Portfolio */}
      <div style={{ marginTop: "2rem" }}>
        <h2>React Portfolio Website</h2>

        <img
          src={portfolio}
          alt="React Portfolio Screenshot"
          style={{ width: "300px", borderRadius: "10px", marginTop: "1rem" }}
        />

        <p style={{ marginTop: "1rem" }}>
          A multi-page portfolio website built with React and Vite. It includes a
          navigation bar, custom pages, and a contact form. This project
          demonstrates component-based architecture, routing, and deployment.
        </p>
      </div>
    </div>
  );
}

export default Projects;
