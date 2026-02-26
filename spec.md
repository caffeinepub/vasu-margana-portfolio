# Specification

## Summary
**Goal:** Rewrite the Projects section from scratch to display exactly 5 specific projects with only titles and buttons — no extra metadata.

**Planned changes:**
- Delete all existing content in `ProjectsSection.tsx` and rewrite it from scratch
- Hardcode exactly 5 projects: NutriCalciPro, NeuralNetworkFromScratch, ZeroMemory, FakePrediction, Text-to-Image
- Each card shows only the exact project title, a Live button (where applicable), and a GitHub button
- NeuralNetworkFromScratch gets only a GitHub button (no Live button)
- All button URLs match exactly as specified
- No descriptions, tech stack badges, summaries, or any other metadata on any card

**User-visible outcome:** The Projects section displays exactly 5 project cards, each with the correct title and only the specified buttons, with no extra information shown.
