@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Space Grotesk", "Inter", sans-serif;
  --color-ink: #07070f;
  --color-ink-soft: #0d0d1a;
  --color-panel: #12121f;
  --color-line: rgba(255, 255, 255, 0.08);
  --color-muted: #94a3b8;
  --color-accent: #8b5cf6;
  --color-accent-2: #22d3ee;
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  font-family: var(--font-sans);
  background: var(--color-ink);
  color: #f8fafc;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

body.light {
  background: #f6f7fb;
  color: #0f172a;
}

body.light .glass {
  background: rgba(255, 255, 255, 0.72);
  border-color: rgba(15, 23, 42, 0.08);
  box-shadow: 0 10px 40px rgba(15, 23, 42, 0.06);
}

body.light .section-muted {
  color: #475569;
}

::selection {
  background: rgba(139, 92, 246, 0.35);
  color: #fff;
}

.font-display {
  font-family: var(--font-display);
}

.glass {
  background: rgba(18, 18, 31, 0.55);
  border: 1px solid var(--color-line);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
}

.gradient-text {
  background: linear-gradient(135deg, #c4b5fd 0%, #67e8f9 50%, #a78bfa 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.btn-primary {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.9rem 1.5rem;
  border-radius: 999px;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #7c3aed, #06b6d4);
  box-shadow: 0 10px 40px rgba(124, 58, 237, 0.35);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  overflow: hidden;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 50px rgba(34, 211, 238, 0.28);
}

.btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.9rem 1.5rem;
  border-radius: 999px;
  font-weight: 600;
  color: inherit;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.04);
  transition: transform 0.25s ease, border-color 0.25s ease, background 0.25s ease;
}

body.light .btn-secondary {
  border-color: rgba(15, 23, 42, 0.12);
  background: rgba(255, 255, 255, 0.8);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(139, 92, 246, 0.08);
}

.section-pad {
  padding: 6rem 1.25rem;
}

@media (min-width: 768px) {
  .section-pad {
    padding: 7.5rem 2rem;
  }
}

.container-max {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.card-hover {
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease, box-shadow 0.35s ease;
}

.card-hover:hover {
  transform: translateY(-8px);
  border-color: rgba(139, 92, 246, 0.35);
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
}

.noise {
  pointer-events: none;
  position: fixed;
  inset: 0;
  opacity: 0.035;
  z-index: 1;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.masonry {
  columns: 1;
  column-gap: 1rem;
}

@media (min-width: 640px) {
  .masonry { columns: 2; }
}

@media (min-width: 1024px) {
  .masonry { columns: 3; }
}

.masonry-item {
  break-inside: avoid;
  margin-bottom: 1rem;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

input, textarea, select, button {
  font: inherit;
}

:focus-visible {
  outline: 2px solid #a78bfa;
  outline-offset: 3px;
}
