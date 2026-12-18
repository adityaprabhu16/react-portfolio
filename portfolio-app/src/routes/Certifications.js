import React from "react";
import PageHeader from "../components/PageHeader";
import CertList from "../components/CertList";

const Certifications = () => (
  <div className="inner">
    <PageHeader
      label="certifications"
      title="Certifications"
      sub="Some of my interests and completed certifications."
    />
    <CertList />
  </div>
);

export default Certifications;
