import "./ProjectCardStyles.css";

import React from "react";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import projects from "../data/projects";

// Every project that isn't featured; those have their own cards in FeaturedProjects.
// preview: for the home page. Ends with a "see all" tile.
const ProjectGrid = ({ preview }) => {
  const shown = projects.filter((p) => !p.featured);
  return (
    <div className={`pgrid${preview ? "" : " pgrid-wide"}`}>
      {shown.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 3) * 90}>
          <ProjectCard project={p} index={projects.indexOf(p)} />
        </Reveal>
      ))}
      {preview && (
        <Reveal className="pgrid-all" delay={(shown.length % 3) * 90}>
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
