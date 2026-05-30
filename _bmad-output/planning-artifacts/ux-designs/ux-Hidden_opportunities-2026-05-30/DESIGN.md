---
title: "DESIGN.md: Hidden Opportunities Visual Identity"
status: final
created: "2026-05-30"
updated: "2026-05-30"
stage: 5
tokens:
  colors:
    background: "#090d16"
    surface: "#0f172a"
    surface_border: "rgba(255, 255, 255, 0.08)"
    text_primary: "#f8fafc"
    text_secondary: "#94a3b8"
    accent_cyan: "#0ea5e9"
    accent_teal: "#14b8a6"
    danger_crimson: "#e11d48"
    danger_crimson_glow: "rgba(225, 29, 72, 0.15)"
    success_emerald: "#10b981"
  typography:
    font_header: "Outfit, sans-serif"
    font_body: "Inter, sans-serif"
    size_h1: "2rem"
    size_h2: "1.5rem"
    size_body: "0.875rem"
    weight_semibold: "600"
    weight_medium: "500"
  rounded:
    panel: "16px"
    button: "8px"
    token: "9999px"
  spacing:
    container: "24px"
    gap_medium: "16px"
    gap_small: "8px"
  components:
    glass_card: "backdrop-filter: blur(12px); background: rgba(15, 23, 42, 0.6); border: 1px solid rgba(255, 255, 255, 0.08)"
---

# DESIGN.md: Hidden Opportunities Visual Identity

![High-Fidelity Agent Console Mockup](file:///Users/Amit/.gemini/antigravity-ide/brain/e21f3f5a-c113-464b-bce5-a409cbecb718/agent_console_empathy_shield_1780153563957.png)

This document defines the visual identity and design system for the Hidden Opportunities platform, following the Google Labs DESIGN.md spec. All design tokens defined in the frontmatter must be implemented exactly.

---

## Brand & Style
The brand style of Hidden Opportunities is **Sleek Premium High-Tech**. It is designed to look like a cutting-edge, high-trust operational dashboard rather than a standard, boring banking tool. It leverages dark mode, smooth cyan and teal neon-like highlights, and glassmorphic translucent panels with soft, glowing borders. It creates a sense of high-trust safety during emotional crises and gamified momentum during routine support work.

---

## Colors
- **Core Background:** `{tokens.colors.background}` (`#090d16`) - Ultra-dark navy base to minimize eye strain during long agent shifts.
- **Glass Panel Surface:** `{tokens.colors.surface}` (`#0f172a` at 60% opacity) - Translucent dark slate panels.
- **Border Trim:** `{tokens.colors.surface_border}` (`rgba(255, 255, 255, 0.08)`) - Soft, high-precision border strokes to separate layers.
- **Accent Highlight (Delight):** `{tokens.colors.accent_cyan}` (`#0ea5e9`) and `{tokens.colors.accent_teal}` (`#14b8a6`) - Neon cyan and teal used for positive opportunities, active milestone notifications, and success buttons.
- **Danger Red (Empathy Shield):** `{tokens.colors.danger_crimson}` (`#e11d48`) - Deep crimson used exclusively to represent active lockdown safety.
- **Aura Glow:** `{tokens.colors.danger_crimson_glow}` (`rgba(225, 29, 72, 0.15)`) - High-resonance crimson shadow to draw immediate focus to the Empathy Shield card.

---

## Typography
- **Header Font:** `{tokens.typography.font_header}` (Google Font: *Outfit*) - Clean, technical, geometric sans-serif for numbers, section headers, and main metrics.
- **Body UI Font:** `{tokens.typography.font_body}` (Google Font: *Inter*) - High-legibility sans-serif for telemetry transcripts, playbooks, and coaching microcopy.
- **Header 1 Size:** `{tokens.typography.size_h1}` (`2rem` / `32px`) - Bold, high-contrast title.
- **Metrics Size:** `{tokens.typography.size_h2}` (`1.5rem` / `24px`) - Bold, Outfit font to stand out in the dashboard.
- **UI Text Size:** `{tokens.typography.size_body}` (`0.875rem` / `14px`) - Crisp, high-contrast, slate-gray readable text.

---

## Layout & Spacing
- **Responsive Grid:** Flexbox and CSS Grid layout with `{tokens.spacing.container}` (`24px`) margins.
- **Symmetrical Gaps:** `{tokens.spacing.gap_medium}` (`16px`) spacing between dashboard cards.
- **Action Bar Spacing:** `{tokens.spacing.gap_small}` (`8px`) vertical padding between playbooks and button choices.

---

## Elevation & Depth
- **Translucent Depth Layering:** The active UI cards float over the background using glassmorphic properties.
- **Card Styling:** `{tokens.components.glass_card}`
- **Active Glow Elevation:** Empathy Shield active states have a soft, pulsing neon glow (`box-shadow: 0 0 15px rgba(225, 29, 72, 0.4)`) to elevate them from the standard dashboard plane.

---

## Shapes
- **Translucent Panels:** Curved corners using `{tokens.rounded.panel}` (`16px`).
- **Interactive Vouchers:** Buttons with `{tokens.rounded.button}` (`8px`) for a modern, click-friendly outline.
- **Loyalty Badges:** Round indicators with `{tokens.rounded.token}` (`9999px`) for pill-shaped active statuses.

---

## Components

### 1. The Copilot Panel
A floating vertical drawer locked to the right side of the screen (`width: 320px`), using glassmorphic styling, containing the active stress levels, the Empathy Shield indicator, and single-click buttons.
- **Empathy Shield Banner:** Glowing crimson banner (`#e11d48`) with white bold text, pulsing softly.
- **Copilot Buttons:** Custom, rounded-border buttons with a thin cyan hover outline and transition scales (`transform: scale(1.02)` on hover).

### 2. Live Telemetry Waveform
A real-time canvas visualizer showing a smooth, pulsing audio waveform in glowing teal (`#14b8a6`) to display the live speech channel stress levels dynamically.

---

## Do's and Don'ts

### Do
- **Do** use dark mode as the default theme. Enterprise call centers run 24/7 shifts, and dark mode reduces eye strain.
- **Do** use the glowing crimson color (`#e11d48`) *exclusively* for the active Empathy Shield.
- **Do** ensure all text in glassmorphic cards uses high-contrast white or light gray to satisfy WCAG AA contrast rules.

### Don't
- **Don't** use standard, generic colors (e.g., flat red or bright blue). Always use the exact theme tokens.
- **Don't** clutter the agent console with text. Keep copilot playbooks to a maximum of two short sentences.
- **Don't** use default browser fonts (e.g., Arial or Times New Roman). Always load *Outfit* and *Inter*.
