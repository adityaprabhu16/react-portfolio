import "./FeaturedProjectsStyles.css";

import React from "react";
import { Link } from "react-router-dom";
import { pad } from "./ProjectCard";
import { AwardList, PressLinks } from "./Recognition";
import Reveal from "./Reveal";
import projects from "../data/projects";

// Large home page cards for every project marked `featured` in data/projects.js.
const FeaturedProjects = () => (
  <div className="featured">
    {projects
      .filter((p) => p.featured)
      .map((p) => (
        <Reveal as="article" key={p.slug} className="fcard">
          <Link to={`/project/${p.slug}`} className="fcard-img" tabIndex={-1} aria-hidden="true">
            <img src={p.image} alt="" style={{ objectPosition: p.imagePosition || "center" }} />
          </Link>
          <div className="fcard-body">
            <div className="mono accent">
              prj-{pad(projects.indexOf(p) + 1)}{" // "}{p.tag}
              {p.status ? ` // ${p.status.toLowerCase()}` : ""}
            </div>
            <h3 className="fcard-title">{p.title}</h3>
            <p>{p.line}</p>
            {p.awards && <AwardList awards={p.awards} />}
            <div className="chips">
              {p.tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
            {p.press && (
              <div>
                <div className="mono fcard-label">{"//"} in the press</div>
                <PressLinks press={p.press} />
              </div>
            )}
            <Link to={`/project/${p.slug}`} className="btn primary fcard-open" aria-label={`Open project: ${p.title}`}>
              Open project <span className="arrow">→</span>
            </Link>
          </div>
        </Reveal>
      ))}
  </div>
);

export default FeaturedProjects;
