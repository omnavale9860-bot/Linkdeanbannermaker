import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import "./BannerMaker.css";

const THEMES = [
  { name: "Midnight", c1: "#0b1120", c2: "#1e3a5f", accent: "#5ee6d0" },
  { name: "Aurora", c1: "#2e1065", c2: "#7c1d6f", accent: "#f0abfc" },
  { name: "Ember", c1: "#3b0f0a", c2: "#9a3412", accent: "#fb923c" },
  { name: "Terminal", c1: "#0a0e0a", c2: "#0f2e1c", accent: "#4ade80" },
];

export default function BannerMaker() {
  const [name, setName] = useState("Om Navale");
  const [title, setTitle] = useState("Frontend Developer");
  const [tagline, setTagline] = useState("React JS · C++ · API Integration");
  const [skills, setSkills] = useState(["React JS", "C++", "Python", "UI/UX"]);
  const [skillInput, setSkillInput] = useState("");

  const [themeIndex, setThemeIndex] = useState(0);
  const [customMode, setCustomMode] = useState(false);
  const [customColors, setCustomColors] = useState({
    c1: "#0f172a",
    c2: "#155e63",
    accent: "#5ee6d0",
  });
  const [exporting, setExporting] = useState(false);

  const bannerRef = useRef(null);

  const activeColors = customMode ? customColors : THEMES[themeIndex];

  function addSkill() {
    const val = skillInput.trim();
    if (val) {
      setSkills((prev) => [...prev, val]);
      setSkillInput("");
    }
  }

  function removeSkill(index) {
    setSkills((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSkillKeyPress(e) {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  }

  function selectTheme(i) {
    setCustomMode(false);
    setThemeIndex(i);
  }

  function updateCustomColor(key, value) {
    setCustomMode(true);
    setCustomColors((prev) => ({ ...prev, [key]: value }));
  }

  async function handleExport() {
    if (!bannerRef.current) return;
    setExporting(true);
    try {
      const canvas = await html2canvas(bannerRef.current, {
        scale: 2,
        backgroundColor: null,
      });
      const link = document.createElement("a");
      link.download = "linkedin-banner.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setExporting(false);
    }
  }

  return (
    <div className="bf-wrap">
      <div className="bf-header">
        <div className="bf-eyebrow">// banner_forge.exe</div>
        <h1>LinkedIn Banner Maker</h1>
        <p>
          Build a developer-styled banner with glass-finished skill chips.
          Fully customizable, free to use, exports at the exact LinkedIn
          banner size (1584×396).
        </p>
      </div>

      <div className="bf-preview-shell">
        <div className="bf-banner" ref={bannerRef}>
          <div
            className="bf-bg-layer"
            style={{
              background: `linear-gradient(135deg, ${activeColors.c1}, ${activeColors.c2})`,
            }}
          />
          <div
            className="bf-glow bf-glow-a"
            style={{ background: activeColors.accent }}
          />
          <div
            className="bf-glow bf-glow-b"
            style={{ background: activeColors.accent }}
          />
          <div className="bf-grid-layer" />

          <div className="bf-content">
            <h1 className="bf-name">{name || "Your Name"}</h1>
            <p className="bf-title" style={{ color: activeColors.accent }}>
              {title || "Your Title"}
            </p>
            <p className="bf-tagline">{tagline}</p>
          </div>

          <div className="bf-chip-dock">
            {skills.map((s, i) => (
              <div
                key={i}
                className="bf-chip"
                style={{
                  boxShadow: `0 2px 10px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.15), 0 0 14px ${activeColors.accent}33`,
                }}
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bf-panel">
        <h2>Text</h2>
        <div className="bf-row2">
          <div className="bf-field">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="bf-field">
            <label>Title / Role</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
        </div>
        <div className="bf-field">
          <label>Tagline (small line under title)</label>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
          />
        </div>
      </div>

      <div className="bf-panel">
        <h2>Theme</h2>
        <div className="bf-theme-grid">
          {THEMES.map((t, i) => (
            <div
              key={t.name}
              className={
                "bf-theme-swatch" +
                (!customMode && themeIndex === i ? " active" : "")
              }
              style={{
                background: `linear-gradient(135deg, ${t.c1}, ${t.c2})`,
              }}
              title={t.name}
              onClick={() => selectTheme(i)}
            />
          ))}
        </div>
        <div className="bf-custom-colors">
          <label>
            Custom
            <input
              type="color"
              value={customColors.c1}
              onChange={(e) => updateCustomColor("c1", e.target.value)}
            />
          </label>
          <label>
            →
            <input
              type="color"
              value={customColors.c2}
              onChange={(e) => updateCustomColor("c2", e.target.value)}
            />
          </label>
          <label>
            Accent
            <input
              type="color"
              value={customColors.accent}
              onChange={(e) => updateCustomColor("accent", e.target.value)}
            />
          </label>
        </div>
      </div>

      <div className="bf-panel">
        <h2>Skills (glass chips)</h2>
        <div className="bf-skill-input-row">
          <input
            type="text"
            placeholder="e.g. React JS — press Enter to add"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyPress={handleSkillKeyPress}
          />
          <button className="bf-btn" onClick={addSkill}>
            Add
          </button>
        </div>
        <div className="bf-skill-list">
          {skills.map((s, i) => (
            <div className="bf-skill-pill" key={i}>
              <span>{s}</span>
              <button onClick={() => removeSkill(i)}>×</button>
            </div>
          ))}
        </div>
      </div>

      <button className="bf-btn-primary" onClick={handleExport} disabled={exporting}>
        {exporting ? "Rendering..." : "Download Banner (PNG, 1584×396)"}
      </button>
      <div className="bf-footer-note">
        Free forever — no watermark, no signup. Built with{" "}
        <b>Banner Forge</b>.
      </div>
    </div>
  );
}
