# monis.rent — Visual Workspace Configurator

An interactive workspace builder for digital nomads and remote teams in Bali to visually design and rent their ideal office setup.

## Approach & Tech Choices
- **Next.js (App Router) & TypeScript:** Chosen for fast rendering, clean component architecture, and strict type safety across catalog items and rental calculations.
- **Tailwind CSS:** Enabled rapid, responsive UI styling with a warm Bali-inspired palette.
- **Zustand:** Lightweight state management to keep the live SVG studio preview, preset configurations, and checkout summary synchronized without unnecessary re-renders.
- **User-Centric UX:** Added one-click presets (*Light Nomad* vs. *Pro Dev Setup*) and multi-week discount tiers so remote workers landing in Bali can configure and reserve a full setup in under a minute.

## What I Would Improve With More Time
- Add drag-and-drop positioning on the canvas so users can freely arrange monitors, lamps, and plants on the desk.
- Persist custom setups via URL query parameters so teams can share configured setups with a single link.
- Integrate real product photography layers and delivery date scheduling for Canggu, Ubud, and Seminyak zones.