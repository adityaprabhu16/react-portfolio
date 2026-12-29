import React from "react";
import PageHeader from "../components/PageHeader";
import FeaturedProjects from "../components/FeaturedProjects";
import ProjectGrid from "../components/ProjectGrid";
import SectionHeading from "../components/SectionHeading";

const Project = () => (
  <div className="inner">
    <PageHeader label="projects" title="Projects" sub="Some of my most recent works. Open one for the full story, tools and links." />
    <section className="section">
      <SectionHeading index="01" title="Featured Projects" />
      <FeaturedProjects />
    </section>
    <section className="section divided">
      <SectionHeading index="02" title="Other Projects" />
      <ProjectGrid />
    </section>
  </div>
);

export default Project;
