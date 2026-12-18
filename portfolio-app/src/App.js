import React from "react";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./routes/Home";
import About from "./routes/About";
import Project from "./routes/Project";
import ProjectDetail from "./routes/ProjectDetail";
import Contact from "./routes/Contact";
import Certifications from "./routes/Certifications";
import NotFound from "./routes/NotFound";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/project" element={<Project />} />
        <Route path="/project/:slug" element={<ProjectDetail />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
