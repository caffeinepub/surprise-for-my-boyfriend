# Specification

## Summary
**Goal:** Fix the "Our Story" timeline section visibility and make the "Reasons" flip cards work correctly with toggle behavior on mobile.

**Planned changes:**
- Fix `TimelineSection.tsx` so the "Our Story" section is always visible on the main page, loading timeline events from the backend/localStorage or falling back to default events, and displaying each item's date, title, description, and icon in an alternating left/right layout
- Fix `ReasonsSection.tsx` to implement proper CSS 3D flip cards using `perspective` and `rotateY` transforms, with hover-to-flip on desktop and tap-to-toggle on mobile (per-card independent flip state managed via React state), preserving existing pulse/glow effects

**User-visible outcome:** The "Our Story" timeline is fully visible on the main page with all events displayed, and the reason cards flip correctly — hovering on desktop reveals the back face, while tapping on mobile toggles the card between front and back independently per card.
