import React from "react";
import { Link } from "react-router-dom";

const SectionHeading = ({ index, title, linkTo, linkLabel }) => (
  <div className="section-head">
    <div>
      <div className="mono accent">{"//"} {index}</div>
      <h2 className="section-title">{title}</h2>
    </div>
    {linkTo && (
      <Link to={linkTo} className="mono text-link">
        {linkLabel} →
      </Link>
    )}
  </div>
);

export default SectionHeading;
