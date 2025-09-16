import React from "react";

const projects = [
  {
    id: 1,
    name: "Portfolio Website",
    description: "A personal portfolio showcasing my skills and projects.",
    tech: ["React", "Tailwind CSS"],
  },
  {
    id: 2,
    name: "E-Commerce Store",
    description: "An online store with product listings, cart, and checkout.",
    tech: ["React", "Redux", "Node.js"],
  },
  {
    id: 3,
    name: "Chat Application",
    description: "A real-time chat app with Firebase authentication.",
    tech: ["React", "Firebase", "CSS"],
  },
];

function Projects() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>🚀 My Projects</h1>
      {projects.map((project) => (
        <div
          key={project.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <h2>{project.name}</h2>
          <p>{project.description}</p>
          <p>
            <b>Tech Used:</b> {project.tech.join(", ")}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Projects;
