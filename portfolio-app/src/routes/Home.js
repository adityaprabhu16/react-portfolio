import "./HomeStyles.css";

import React from "react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import FeaturedProjects from "../components/FeaturedProjects";
import ProjectGrid from "../components/ProjectGrid";
import ExperienceList from "../components/ExperienceList";
import CertList from "../components/CertList";
import Reveal from "../components/Reveal";
import site from "../data/site";

const Home = () => (
  <>
    <Hero />
    <div className="inner">
      <section className="section">
        <SectionHeading index="01" title="Featured Projects" linkTo="/project" linkLabel="all projects" />
        <FeaturedProjects />
      </section>

      <section className="section divided">
        <SectionHeading index="02" title="Other Projects" />
        <ProjectGrid preview />
      </section>

      <section className="section">
        <SectionHeading index="03" title="Experience" />
        <ExperienceList />
      </section>

      <section className="section">
        <SectionHeading index="04" title="Certifications" linkTo="/certifications" linkLabel="details" />
        <CertList compact limit={4} />
      </section>

      <section className="section">
        <SectionHeading index="05" title="About" />
        <Reveal className="home-about">
          <p className="home-about-lede">{site.bio}</p>
          <div className="row">
            <Link to="/about" className="btn">
              More about me <span className="arrow">→</span>
            </Link>
          </div>
        </Reveal>
      </section>

      <Reveal as="section" className="section home-cta">
        <h2 className="home-cta-title">Let's have a chat.</h2>
        <Link to="/contact" className="btn primary">
          Contact me <span className="arrow">→</span>
        </Link>
      </Reveal>
    </div>
  </>
);

export default Home;
