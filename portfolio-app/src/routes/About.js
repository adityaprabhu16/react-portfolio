import React from "react";
import PageHeader from "../components/PageHeader";
import AboutContent from "../components/AboutContent";
import site from "../data/site";

const About = () => (
  <div className="inner">
    <PageHeader label="about" title="About" sub={`I'm a ${site.role}.`} />
    <AboutContent />
  </div>
);

export default About;
