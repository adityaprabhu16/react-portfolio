import "./ProjectDetailStyles.css";

import React from "react";
import { Link, useParams } from "react-router-dom";
import projects from "../data/projects";
import { pad } from "../components/ProjectCard";
import { AwardList, PressLinks } from "../components/Recognition";
import Reveal from "../components/Reveal";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <NotFound />;

  const p = projects[index];
  const prev = projects[index - 1];
  const next = projects[index + 1];
  const paragraphs = p.description.split(/\n\s*\n/);
  const details = [
    ["project", `prj-${pad(index + 1)} / ${pad(projects.length)}`],
    ["area", `#${p.tag}`],
    p.status && ["status", p.status],
  ].filter(Boolean);

  return (
    <div className="inner pd">
      <Link to="/project" className="mono text-link pd-back">
        ← all projects
      </Link>

      <header className="pd-head reveal in">
        <div className="mono accent">
          prj-{pad(index + 1)}{" // "}{p.tag}
          {p.status ? ` // ${p.status.toLowerCase()}` : ""}
        </div>
        <h1 className="page-title">{p.title}</h1>
        {p.subtitle && <p className="page-sub">{p.subtitle}</p>}
      </header>

      <Reveal as="figure" className="pd-hero">
        <img src={p.image} alt={p.imageAlt} />
      </Reveal>

      <div className="pd-cols">
        <Reveal>
          <div className="mono label">{"//"} overview</div>
          <div className="pd-desc">
            {paragraphs.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>
          {p.awards && p.awards.length > 0 && (
            <>
              <div className="mono label pd-sublabel">{"//"} awards</div>
              <AwardList awards={p.awards} />
            </>
          )}
          {p.highlights && p.highlights.length > 0 && (
            <>
              <div className="mono label pd-sublabel">{"//"} highlights</div>
              <ul className="pd-highlights">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </>
          )}
        </Reveal>

        <Reveal className="pd-side" delay={100}>
          <div className="mono label">{"//"} details</div>
          <dl className="pd-spec">
            {details.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <div className="mono label pd-sublabel">{"//"} tools</div>
          <div className="chips">
            {p.tools.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          {p.links && p.links.length > 0 && (
            <>
              <div className="mono label pd-sublabel">{"//"} links</div>
              <div className="pd-links">
                {p.links.map((l, i) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn${i === 0 ? " primary" : ""}`}
                  >
                    {l.label} <span className="arrow">↗</span>
                  </a>
                ))}
              </div>
            </>
          )}

          {p.press && p.press.length > 0 && (
            <>
              <div className="mono label pd-sublabel">{"//"} in the press</div>
              <PressLinks press={p.press} />
            </>
          )}
        </Reveal>
      </div>

      {p.gallery && p.gallery.length > 0 && (
        <section className="pd-gallery">
          <div className="mono label">{"//"} gallery</div>
          <div className="pd-gallery-grid">
            {p.gallery.map((g) => (
              <figure key={g.src}>
                <img src={g.src} alt={g.caption || p.title} loading="lazy" />
                {g.caption && <figcaption className="mono">{g.caption}</figcaption>}
              </figure>
            ))}
          </div>
        </section>
      )}

      <nav className="pd-pager" aria-label="More projects">
        {prev ? (
          <Link to={`/project/${prev.slug}`} className="pd-page">
            <span className="mono">← previous</span>
            <span className="pd-page-title">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/project/${next.slug}`} className="pd-page pd-next">
            <span className="mono">next →</span>
            <span className="pd-page-title">{next.title}</span>
          </Link>
        ) : (
          <Link to="/project" className="pd-page pd-next">
            <span className="mono">done →</span>
            <span className="pd-page-title">All projects</span>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default ProjectDetail;
