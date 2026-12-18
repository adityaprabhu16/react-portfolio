import React from "react";
import { Link } from "react-router-dom";

export const pad = (n) => String(n).padStart(2, "0");

const ProjectCard = ({ project, index }) => (
  <Link to={`/project/${project.slug}`} className="pcard">
    <div className="pcard-img">
      <img
        src={project.image}
        alt={project.imageAlt}
        loading="lazy"
        style={{ objectPosition: project.imagePosition || "center" }}
      />
      {project.status && <span className="pcard-status mono">{project.status}</span>}
    </div>
    <div className="pcard-body">
      <div className="pcard-meta mono">
        <span>prj-{pad(index + 1)}</span>
        <span>#{project.tag}</span>
      </div>
      <h3 className="pcard-title">{project.title}</h3>
      <p className="pcard-line">{project.line}</p>
      <span className="pcard-open mono">
        open project <span className="arrow">→</span>
      </span>
    </div>
  </Link>
);

export default ProjectCard;
