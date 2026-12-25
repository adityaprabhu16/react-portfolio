import "./CertListStyles.css";

import React from "react";
import Reveal from "./Reveal";
import certifications from "../data/certifications";

// compact: hide the long descriptions. limit: show only the first few. The home page uses both.
const CertList = ({ compact = false, limit }) => (
  <ol className={`certs${compact ? " compact" : ""}`}>
    {certifications.slice(0, limit).map((c, i) => {
      const Row = c.url ? "a" : "div";
      const link = c.url ? { href: c.url, target: "_blank", rel: "noopener noreferrer" } : {};
      return (
        <Reveal as="li" key={c.title} delay={i * 80}>
          <Row className="cert" {...link}>
            {c.image ? (
              <div className="cert-thumb">
                <img src={c.image} alt="" loading="lazy" />
              </div>
            ) : (
              <div className="cert-thumb cert-thumb-empty mono">{String(i + 1).padStart(2, "0")}</div>
            )}
            <div className="cert-main">
              <div className="cert-meta mono">
                <span>{c.issuer}</span>
                <span>{c.date}</span>
              </div>
              <h3 className="cert-title">{c.title}</h3>
              {!compact && c.description && <p className="cert-desc">{c.description}</p>}
              {c.topics && c.topics.length > 0 && (
                <div className="cert-topics mono">
                  {c.topics.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              )}
            </div>
            {c.url && (
              <span className="cert-go mono">
                credential <span className="arrow">↗</span>
              </span>
            )}
          </Row>
        </Reveal>
      );
    })}
  </ol>
);

export default CertList;
