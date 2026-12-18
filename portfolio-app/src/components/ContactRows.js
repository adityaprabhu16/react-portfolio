import "./ContactRowsStyles.css";

import React, { useState } from "react";
import site from "../data/site";

const ContactRows = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const rows = [
    { label: "email", value: site.email, href: `mailto:${site.email}`, copy: true },
    { label: "phone", value: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, "")}` },
    ...site.social.map((s) => ({ label: s.label.toLowerCase(), value: s.handle, href: s.url, external: true })),
    { label: "location", value: site.location },
  ];

  return (
    <div className="crows">
      {rows.map((r) => {
        const body = (
          <>
            <span className="mono crow-label">{r.label}</span>
            <span className="crow-value">{r.value}</span>
          </>
        );
        return (
          <div key={r.label} className={`crow${r.href ? "" : " static"}`}>
            {r.href ? (
              <a
                className="crow-link"
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {body}
                <span className="mono crow-arrow">{r.external ? "↗" : "→"}</span>
              </a>
            ) : (
              <div className="crow-link">{body}</div>
            )}
            {r.copy && (
              <button type="button" className="btn small crow-copy" onClick={copyEmail}>
                <span aria-live="polite">{copied ? "copied" : "copy"}</span>
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ContactRows;
