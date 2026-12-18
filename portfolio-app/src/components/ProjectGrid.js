import "./ProjectCardStyles.css";

import React from "react";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import projects from "../data/projects";

// limit: show only the first N projects, followed by a "see all" tile.
const ProjectGrid = ({ limit }) => {
  const shown = limit ? projects.slice(0, limit) : projects;
  return (
    <div className="pgrid">
      {shown.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 3) * 90}>
          <ProjectCard project={p} index={i} />
        </Reveal>
      ))}
      {limit && (
        <Reveal delay={(shown.length % 3) * 90}>
          <Link to="/project" className="pcard pcard-all">
            <span className="mono accent">{"//"} all work</span>
            <span className="pcard-all-plus" aria-hidden="true">+</span>
            <span className="pcard-all-text">
              See all {projects.length} projects <span className="arrow">→</span>
            </span>
          </Link>
        </Reveal>
      )}
    </div>
  );
};

export default ProjectGrid;
