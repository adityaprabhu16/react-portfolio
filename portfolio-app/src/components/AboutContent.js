import "./AboutContentStyles.css";

import React from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import site from "../data/site";
import projects from "../data/projects";
import dashboard from "../assets/projects/canopy-dashboard.jpg";
import streaming from "../assets/projects/irrigation-stream.jpg";

// Every tool listed on a project, once each, in first-seen order.
const allTools = [...new Set(projects.flatMap((p) => p.tools))];

const AboutContent = () => (
  <>
    <div className="about">
      <Reveal className="about-text">
        <div className="mono label">{"//"} who am I?</div>
        <p className="about-lede">{site.about}</p>
        <p className="about-body">{site.bio}</p>
        <p className="about-body">
          Take a look at a couple of the dashboards I have created in React.js.
        </p>
        <div className="row about-btns">
          <Link to="/project" className="btn primary">
            View projects <span className="arrow">→</span>
          </Link>
          <Link to="/contact" className="btn">
            Contact
          </Link>
        </div>
      </Reveal>
      <Reveal className="about-shots" delay={120}>
        <figure className="shot shot-top">
          <img src={dashboard} alt="Canopy Systems greenhouse dashboard built in React" />
        </figure>
        <figure className="shot shot-bottom">
          <img src={streaming} alt="Real-time humidity chart and irrigation control built in React" />
        </figure>
      </Reveal>
    </div>

    <Reveal className="section about-tools">
      <div className="mono label">{"//"} tools used across my projects</div>
      <div className="chips">
        {allTools.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </div>
    </Reveal>
  </>
);

export default AboutContent;
