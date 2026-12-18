import React from "react";

const PageHeader = ({ label, title, sub }) => (
  <header className="page-head reveal in">
    <div className="mono accent">{"//"} {label}</div>
    <h1 className="page-title">{title}</h1>
    {sub && <p className="page-sub">{sub}</p>}
  </header>
);

export default PageHeader;
