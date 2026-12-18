import React from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

const NotFound = () => (
  <div className="inner">
    <PageHeader label="404" title="Page not found." sub="That page doesn't exist, or it has moved." />
    <div className="row">
      <Link to="/" className="btn primary">
        Go home <span className="arrow">→</span>
      </Link>
      <Link to="/project" className="btn">
        See projects
      </Link>
    </div>
  </div>
);

export default NotFound;
