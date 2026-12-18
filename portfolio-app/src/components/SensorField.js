import React, { useEffect, useRef } from "react";

/*
  An interactive "sensor network": nodes drift, link up when close, and pass
  data packets along their links. The cursor acts as a gateway that connects
  to nearby nodes; clicking pings the network from the nearest node.
*/
const ACCENT = "143,227,154";
const TEXT = "236,238,234";
const LINK_DIST = 140;
const HUBS = ["React", "MQTT", "ROS", "Flask", "RAG"];

const rand = (a, b) => a + Math.random() * (b - a);

const SensorField = () => {
  const canvasRef = useRef(null);
  const telRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv.getContext("2d");
    const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let nodes = [];
    let packets = [];
    let rings = [];
    let frame = 0;
    let raf = 0;
    let visible = true;
    let lastSpawn = 0;
    const mouse = { x: -9999, y: -9999, on: false };

    const makeNodes = () => {
      const count = Math.max(16, Math.min(40, Math.round((W * H) / 11000)));
      nodes = [];
      for (let i = 0; i < count; i++) {
        const hub = i < HUBS.length;
        nodes.push({
          x: rand(30, W - 30),
          y: rand(30, H - 30),
          vx: rand(-0.18, 0.18),
          vy: rand(-0.18, 0.18),
          r: hub ? 5 : rand(1.6, 2.8),
          label: hub ? HUBS[i] : "",
          flash: 0,
        });
      }
    };

    const size = () => {
      const w = cv.clientWidth;
      if (!w) return;
      const first = W === 0;
      const sx = first ? 1 : w / W;
      const sy = first ? 1 : cv.clientHeight / H;
      W = w;
      H = cv.clientHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) makeNodes();
      else nodes.forEach((n) => { n.x *= sx; n.y *= sy; });
    };

    const neighbors = (n) => nodes.filter((m) => m !== n && Math.hypot(m.x - n.x, m.y - n.y) < LINK_DIST);

    const send = (from, to, speed = rand(0.012, 0.02), hops = 2) => {
      if (packets.length > 40) return;
      packets.push({ from, to, t: 0, speed, hops });
    };

    const spawnRandom = () => {
      const a = nodes[Math.floor(Math.random() * nodes.length)];
      const nb = neighbors(a);
      if (nb.length) send(a, nb[Math.floor(Math.random() * nb.length)]);
    };

    const nearest = (x, y) => {
      let best = null;
      let bd = Infinity;
      nodes.forEach((n) => {
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < bd) { bd = d; best = n; }
      });
      return best;
    };

    const step = (now) => {
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 12 || n.x > W - 12) n.vx *= -1;
        if (n.y < 12 || n.y > H - 12) n.vy *= -1;
        n.x = Math.max(12, Math.min(W - 12, n.x));
        n.y = Math.max(12, Math.min(H - 12, n.y));
        if (mouse.on) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 90 && d > 0) {
            n.x += (dx / d) * 0.6;
            n.y += (dy / d) * 0.6;
          }
        }
        n.flash *= 0.94;
      });

      if (now - lastSpawn > 380) {
        lastSpawn = now;
        spawnRandom();
      }

      packets = packets.filter((p) => {
        p.t += p.speed;
        if (p.t < 1) return true;
        p.to.flash = 1;
        if (p.hops > 0 && Math.random() < 0.6) {
          const nb = neighbors(p.to).filter((m) => m !== p.from);
          if (nb.length) send(p.to, nb[Math.floor(Math.random() * nb.length)], p.speed, p.hops - 1);
        }
        return false;
      });

      rings = rings.filter((r) => (r.r += 3.2) < 260);
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // faint dot grid
      ctx.fillStyle = `rgba(${TEXT},0.06)`;
      for (let x = 12; x < W; x += 24) for (let y = 12; y < H; y += 24) ctx.fillRect(x - 0.6, y - 0.6, 1.2, 1.2);

      // links
      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK_DIST) {
            ctx.strokeStyle = `rgba(${TEXT},${(0.22 * (1 - d / LINK_DIST)).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // cursor gateway
      if (mouse.on) {
        nodes.forEach((n) => {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d < 180) {
            ctx.strokeStyle = `rgba(${ACCENT},${(0.5 * (1 - d / 180)).toFixed(3)})`;
            ctx.setLineDash([3, 4]);
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        });
        ctx.strokeStyle = `rgba(${ACCENT},0.8)`;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 6, 0, Math.PI * 2);
        ctx.stroke();
      }

      // ping rings
      rings.forEach((r) => {
        ctx.strokeStyle = `rgba(${ACCENT},${(0.5 * (1 - r.r / 260)).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // packets
      packets.forEach((p) => {
        const x = p.from.x + (p.to.x - p.from.x) * p.t;
        const y = p.from.y + (p.to.y - p.from.y) * p.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, `rgba(${ACCENT},0.9)`);
        g.addColorStop(1, `rgba(${ACCENT},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgb(${ACCENT})`;
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      // nodes
      ctx.font = "11px 'JetBrains Mono', ui-monospace, monospace";
      ctx.textBaseline = "middle";
      nodes.forEach((n) => {
        if (n.flash > 0.05) {
          ctx.fillStyle = `rgba(${ACCENT},${(0.25 * n.flash).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 10 * n.flash, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#101210";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = n.flash > 0.3 ? `rgb(${ACCENT})` : `rgba(${TEXT},${n.label ? 0.75 : 0.5})`;
        ctx.stroke();
        if (n.label) {
          ctx.fillStyle = `rgba(${TEXT},0.7)`;
          ctx.fillText(n.label, n.x + 10, n.y);
        }
      });
    };

    const telemetry = () => {
      if (!telRef.current) return;
      let links = 0;
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++)
          if (Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) < LINK_DIST) links++;
      const pad = (v) => String(v).padStart(2, "0");
      telRef.current.textContent = `nodes ${pad(nodes.length)}  links ${pad(links)}  packets ${pad(packets.length)}`;
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!visible || !W) return;
      step(now);
      draw();
      if (frame++ % 12 === 0) telemetry();
    };

    const pos = (e) => {
      const b = cv.getBoundingClientRect();
      return { x: e.clientX - b.left, y: e.clientY - b.top };
    };
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      const p = pos(e);
      mouse.x = p.x;
      mouse.y = p.y;
      mouse.on = true;
    };
    const onLeave = () => {
      mouse.on = false;
    };
    const onDown = (e) => {
      const p = pos(e);
      rings.push({ x: p.x, y: p.y, r: 4 });
      const n = nearest(p.x, p.y);
      if (n) {
        n.flash = 1;
        neighbors(n).forEach((m) => send(n, m, 0.03, 2));
      }
      if (calm) draw();
    };

    size();
    const ro = "ResizeObserver" in window ? new ResizeObserver(() => { size(); if (calm) draw(); }) : null;
    if (ro) ro.observe(cv);
    const io =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; })
        : null;
    if (io) io.observe(cv);

    cv.addEventListener("pointermove", onMove);
    cv.addEventListener("pointerleave", onLeave);
    cv.addEventListener("pointerdown", onDown);

    if (calm) {
      for (let i = 0; i < 6; i++) spawnRandom();
      packets.forEach((p) => { p.t = 0.5; });
      draw();
      telemetry();
    } else {
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      cv.removeEventListener("pointermove", onMove);
      cv.removeEventListener("pointerleave", onLeave);
      cv.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div className="field">
      <canvas
        ref={canvasRef}
        className="field-canvas"
        aria-label="Animated network of sensor nodes passing data packets"
        role="img"
      />
      <div className="field-tel mono" ref={telRef} aria-hidden="true" />
      <div className="field-hint mono" aria-hidden="true">
        move to connect · click to ping
      </div>
    </div>
  );
};

export default SensorField;
