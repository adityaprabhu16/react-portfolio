import "./RecognitionStyles.css";

import React from "react";

// Awards and press coverage, shared by the featured cards and the project pages.
export const AwardList = ({ awards }) => (
  <ul className="awards">
    {awards.map((a) => (
      <li key={a}>{a}</li>
    ))}
  </ul>
);

export const PressLinks = ({ press }) => (
  <div className="press mono">
    {press.map((item) => (
      <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer" className="press-link">
        {item.outlet} <span aria-hidden="true">↗</span>
      </a>
    ))}
  </div>
);
