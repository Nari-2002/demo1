import React from "react";
import About from "./About";
import Projects from "./Projects";
import Users from "./Users";
import "./App.css"
import Details from "./details";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🏡 Home</h1>
      <p>Welcome! Click a link to scroll to a section below.</p>

      {/* Navigation Links */}
      <nav style={{ marginTop: "20px",position:"sticky",top:"0" }}>
        <a href="#about" style={{ marginRight: "15px" }}>About</a>
        <a href="#projects" style={{ marginRight: "15px" }}>Projects</a>
        <a href="#users" style={{ marginRight: "15px" }}>Users</a>
      </nav>

      {/* Sections */}
      <section id="about" style={{ marginTop: "80px" }}>
        <About />
      </section>

      <section id="projects" style={{ marginTop: "80px" }}>
        <Projects />
      </section>

      <section id="users" style={{ marginTop: "80px" }}>
        <Users />
      </section>
      <Details />
    </div>
  );
}

export default App;
