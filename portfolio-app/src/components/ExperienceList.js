import "./ExperienceListStyles.css";

import React from "react";
import Reveal from "./Reveal";
import { awards, experience } from "../data/experience";

const ExperienceList = () => (
  <div className="xp">
    {experience.map((job) => (
      <Reveal key={job.org} className="xp-row">
        <div className="mono xp-dates">{job.dates}</div>
        <div>
          <h3 className="xp-title">{job.title}</h3>
          <div className="mono accent">{job.org}</div>
          <ul className="xp-points">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {job.links && (
            <div className="xp-links mono">
              {job.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="text-link">
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </Reveal>
    ))}
    <Reveal className="xp-row">
      <div className="mono xp-dates">Awards</div>
      <ul className="xp-awards">
        {awards.map((a) => (
          <li key={a.title}>
            <span className="xp-award">{a.title}</span>
            <span className="mono xp-dates">
              {a.year} · {a.detail}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  </div>
);

export default ExperienceList;
