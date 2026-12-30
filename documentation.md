# Documentation — Personal Portfolio Website

This document outlines the structure, design system, responsive strategy, and Vanilla JavaScript functionality of Prachi Kumari's personal portfolio website.

---

## 1. Website Structure

The project is a static single-page website built with semantic HTML5 (`index.html`), pure CSS3 (`style.css`), and Vanilla JavaScript (`script.js`).

| Section | HTML `id` | Layout Pattern | Purpose |
| --- | --- | --- | --- |
| Header / Navigation | `#site-header` | Sticky bar + mobile drawer (`<= 840px`) | `PK` monogram badge and 7 links (`Home`, `About`, `Experience`, `Skills`, `Projects`, `Education`, `Contact`). |
| Home (Hero) | `#home` | Asymmetric split grid | Introduces Prachi Kumari alongside an **At a Glance** profile snapshot card. |
| About Me | `#about` | 2-column editorial split | Background summary, interests, and 3-column quick facts row. |
| Experience | `#experience` | Tonal band + vertical timeline | Shows *Technical Head — Tech Catalyst, TCET* and *Executive Organizing Committee — Axios EDIC, TCET*. |
| Skills | `#skills` | 2×2 structured card grid | Groups skills into Programming Languages, Web Development, Core Concepts, and Tools without ratings or bars. |
| Projects | `#projects` | Tonal band + featured split + 2-col future grid | Highlights *Responsive Spotify Landing Page Clone* with a pure CSS wireframe preview and expandable placeholder slots. |
| Education | `#education` | Highlighted degree banner + 3-col GPA strip + 2-col cards | Displays TCET (`B.E. in IT`, `2025–2029`, `9.77 CGPA`), **Academic Performance** (Sem 1–3 GPAs), HSC (`80.8%`), and SSC (`89%`). |
| Spoken Languages | `#languages` | Compact horizontal strip | Quietly lists `English` and `Hindi` separately from programming languages. |
| Contact | `#contact` | Tonal band + 2-col split | Functional `mailto:` button, `Copy Email` button, full-row clickable Email/GitHub/LinkedIn links, and LeetCode placeholder. |
| Footer | `.site-footer` | Single-row bar | Dynamic copyright year and back-to-top anchor. |

### Accessibility Highlights

- **Skip to main content** link for keyboard users.
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`).
- `aria-labelledby` links each section to its visible heading.
- Visible `:focus-visible` outlines and `aria-expanded` / `aria-controls` on the mobile menu button.
- Live status regions (`role="status"`, `aria-live="polite"`) for copy-email feedback and placeholder notices.
- `target="_blank"` external links include `rel="noopener noreferrer"`.

---

## 2. Design System & Visual Decisions

### Color Palette

The warm ivory, charcoal, and muted sage green palette avoids dark navy, purple, neon colors, and glowing effects while using alternating subtle surface bands (`--bg` and `--bg-band`) to give clear section rhythm:

| Token | Hex | Usage |
| --- | --- | --- |
| `--bg` | `#faf8f3` | Warm ivory main background |
| `--bg-band` | `#f3f1ea` | Subtle tonal section band (Experience, Projects, Contact) |
| `--surface` | `#fdfcf9` | Crisp elevated-flat card surface |
| `--ink` | `#1b1d1a` | Charcoal headings and primary values |
| `--text` | `#4a4e47` | Soft slate-grey body text |
| `--text-muted` | `#696d65` | Metadata, labels, and subtle notes |
| `--accent` | `#516652` | Muted sage green primary accent |
| `--accent-dark` | `#3d4e3e` | Darker sage hover state and numeric highlights |
| `--accent-tint` | `#eaece6` | Gentle hover fill and preview backdrop |
| `--accent-soft` | `#d5dcd3` | Subtle sage hairline border |
| `--border` | `#dcd9ce` | Default hairline divider |
| `--border-strong` | `#c2beb0` | Stronger border on controls, chips, and hover states |

### Typography

Zero-dependency system font stacks ensure fast loading and reliable offline rendering:

- **Headings & Display (`--font-serif`):** `"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif`
- **Body & UI (`--font-sans`):** `"Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif`
- **Metadata & Indexes (`--font-mono`):** `"Cascadia Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

### Key Layout Improvements

- **Stronger hierarchy & tighter rhythm:** Reduced vertical section padding from `56px–96px` to `44px–68px` and eliminated repetitive identical vertical rows.
- **Pure CSS project preview:** Uses a clean minimal wireframe built only with HTML/CSS blocks (no stock photos, random illustrations, or external images).
- **Varied section compositions:** Asymmetric hero split, editorial about split, vertical timeline, 2×2 skills grid, featured project showcase + dashed upcoming slots, degree highlight + side-by-side schooling, compact spoken-languages strip, and full-row clickable contact directory.

### Responsive Breakpoints

- **Desktop (`> 900px`):** Full multi-column compositions and 7-link horizontal navbar.
- **Tablet (`<= 900px`):** Hero, About, Featured Project, and Contact stack smoothly to single column; degree CGPA block moves cleanly below the college name.
- **Navbar Collapse (`<= 840px`):** Switches the 7-link navbar to a clean dropdown drawer (`max-height` scrollable) before links can crowd or wrap.
- **Mobile (`<= 720px`):** Stacks About facts, Skills grid, Future Projects, and HSC/SSC cards; simplifies Experience timeline into a compact 2-column marker + card track.
- **Small Phones (`<= 420px`):** Stacks dossier labels, schooling card scores, and contact row labels cleanly for narrow screens (`320px–420px`).

---

## 3. JavaScript Functionality (`script.js`)

All interactivity uses plain Vanilla JavaScript inside a `DOMContentLoaded` listener:

1. **Automatic Footer Year** — Sets `#current-year` using `new Date().getFullYear()`.
2. **Mobile Navigation Drawer** — Toggles `.is-open` and `aria-expanded`; closes on link click, `Escape` (returning focus to `#nav-toggle`), or outside click.
3. **Scroll State & Back-to-Top Button** — Adds `.is-scrolled` to `#site-header` past `12px` and reveals `#scroll-top-btn` past `320px`.
4. **Active Nav Highlighting** — Combines `IntersectionObserver` across all 7 primary nav sections with explicit top (`scrollY < 80` → `Home`) and bottom (`atBottom` → `Contact`) checks.
5. **Subtle Scroll Reveal** — Gently fades section containers in once when entering the viewport (threshold `0.02`), skipped automatically when `prefers-reduced-motion: reduce)` is enabled.
6. **Copy Email Button** — Copies `p.07akumari@gmail.com` via `navigator.clipboard.writeText`, falling back to a temporary `<textarea>` + `document.execCommand("copy")` when opened directly via `file://`.
7. **Placeholder Link Handling** — Links marked with `data-placeholder-link="true"` display a quiet bottom-left notice instead of jumping to an empty anchor.

---

## 4. Expanding & Updating Content

- **Add a new project:** Duplicate one of the `<article class="project-future">` blocks inside `.projects-future-grid` in `index.html`, or replace it with a fuller project entry containing title, bullets, tech tags, and real repository/demo links.
- **Activate pending links:** Replace `href` on the Spotify Clone repository/demo links and the LeetCode row in `index.html`, then remove `class="is-placeholder"` and `data-placeholder-link="true"`.
- **Add screenshots:** Save desktop, tablet, and mobile screenshots inside `screenshots/` and update the links in `README.md`.
