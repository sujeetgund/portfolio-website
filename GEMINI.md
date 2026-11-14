# Portfolio Design & Architecture Guidelines

When designing, updating, or modifying UI components, sections, copy, or styling in this portfolio codebase, adhere to the following strict principles:

## 1. Authentic Copy & Zero-Fluff Taxonomy
- **Strict Ban on AI Slop:** Never use generic marketing buzzwords, sci-fi tropes, or synthetic labels (e.g., avoid "Cognitive Matrix", "Neural Engine", "Cybernetic Systems", "Synergies").
- **No Filler Categories:** Only categorize around real, verified tools and projects. Do not invent focus areas, coursework, or specializations that do not exist in the source data (e.g., degree has no sub-focus; do not fabricate one).
- **Sober Technical Terminology:** Use standard, respected engineering names (e.g., "AI & Agentic Systems", "Databases & Vector Storage", "Backend & Runtime", "Cloud, DevOps & Languages").

## 2. Typography & Code Styling
- **Inline Code:** Always render inline code (`<code>`) in sans-serif (`font-body` / Inter), never in monospace. Reserve monospace strictly for multi-line `<pre><code>` code blocks.
- **Disciplined Scales:** Avoid subpixel fractions (`11.5px`, `13.5px`, `14.4px`, `14.5px`). Use standard Tailwind typography tokens (`text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, etc.).
- **Tabular Figures:** Always apply `tabular-nums` to performance metrics, dates, and GPA values to eliminate digit alignment jitter.

## 3. Layout Architecture & Bento Grids
- **Avoid Identical Box Clones:** Reject flat, repetitive grids of identical cards (e.g., 3 uniform tag boxes).
- **Asymmetric Bento Grids:** Structure multi-discipline skill stacks into asymmetric Bento Grids (e.g., 2+1 / 1+2 interlocking diagonal rhythm) where the flagship focus (Agentic AI & RAG) commands dominant visual weight.
- **Lightweight Native Implementation:** Prefer clean, native Tailwind CSS grids over heavy third-party bento packages (`@magicui`) to maintain zero bundle bloat and strict CAD design consistency.

## 4. Card Anatomy & Micro-Interactions
- **Whole-Card Clickability:** When a card represents an external link, make the entire container clickable. Never nest redundant "View Credential", "Verify", or "Click Here" buttons inside the card.
- **Destinations in Tooltips:** For credential/external cards, reveal destination verification URLs via sleek hover tooltips (`shadcn/ui Tooltip`) rather than clunky inline link icons.
- **Overlapping Border Badges (Form A):** When displaying timeline or active enrollment status over a card, anchor the badge directly to the top border so it cleanly straddles and emerges from the top perimeter (`absolute -top-3.5 left-6 sm:left-8 z-10 bg-white border`).
- **Signature CAD Geometry:** Retain the 2px border radius (`rounded-[2px]`), hairline borders (`border-[#cccccc] hover:border-[#76b900]`), and the signature 12px `#76b900` hover corner square (`group-hover:bg-[#76b900]`).
- **Non-Button Chip Hover:** Non-clickable technical chips must never invert to solid black (avoiding the "dead button" anti-pattern). Use subtle border transitions (`hover:border-[#76b900]`) and gentle background shifts (`hover:bg-[#f8faf6]`).

