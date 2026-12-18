import React from "react";
import PageHeader from "../components/PageHeader";
import ProjectGrid from "../components/ProjectGrid";

const Project = () => (
  <div className="inner">
    <PageHeader label="projects" title="Projects" sub="Some of my most recent works. Open one for the full story, tools and links." />
    <ProjectGrid />
  </div>
);

export default Project;
