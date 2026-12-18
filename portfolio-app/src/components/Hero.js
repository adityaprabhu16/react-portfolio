import "./HeroStyles.css";

import React from "react";
import { Link } from "react-router-dom";
import SensorField from "./SensorField";
import site from "../data/site";

const Hero = () => {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section className="hero">
      <div className="hero-text">
        <div className="mono accent hero-kicker">{"//"} {site.heroKicker}</div>
        <h1 className="hero-name">
          {first}
          <br />
          {rest.join(" ")}
        </h1>
        <p className="hero-role">{site.role}</p>
        <p className="hero-tag">{site.tagline}</p>
        <div className="row">
          <Link to="/project" className="btn primary">
            View projects <span className="arrow">→</span>
          </Link>
          <Link to="/contact" className="btn">
            Contact
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <SensorField />
      </div>
    </section>
  );
};

export default Hero;
