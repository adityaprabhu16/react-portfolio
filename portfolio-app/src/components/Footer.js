import "./FooterStyles.css";

import React from "react";
import { FaGithub, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa";
import site from "../data/site";

const icons = { LinkedIn: FaLinkedin, GitHub: FaGithub, YouTube: FaYoutube, Instagram: FaInstagram };

const Footer = () => {
  return (
    <footer className="footer">
      <span className="mono">
        © {new Date().getFullYear()} · built by Aditya
      </span>
      <div className="footer-social">
        {site.social.map((s) => {
          const Icon = icons[s.label];
          return (
            <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              {Icon ? <Icon size={17} /> : s.label}
            </a>
          );
        })}
      </div>
      <span className="mono footer-loc">{site.locationShort}</span>
    </footer>
  );
};

export default Footer;
