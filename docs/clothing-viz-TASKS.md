# Implementation Tasks — Clothing Visualization MVP (2D SVG)

**Pacing:** Side project, much faster than 3D! Each task can be done in ~30–60 min with AI coding.

---

## Phase 1: Project Setup & Core Scaffold

### Task 1.1: Initialize React + Vite project
- Create new Vite + React project
- Install dependencies: `tailwindcss`
- Setup Tailwind config
- **Output:** Boilerplate project, `src/App.jsx` ready for content
- **Time est:** 10 min

### Task 1.2: Create data types & utility functions
- Define measurements object shape
- Create `computeCanvasDimensions(measurements)` → returns SVG coordinate system
  - Converts cm measurements → canvas units (0–400 height)
  - Returns head radius, torso dimensions, arm length, leg dimensions
- Create sample/default measurements
- **Output:** `src/utils/bodyCalculations.js`
- **Time est:** 15 min

### Task 1.3: Setup localStorage hooks
- Create `useLocalStorage` custom hook for persisting measurements
- Create `useClothingState` hook for managing active clothing selections
- **Output:** `src/hooks/useLocalStorage.js`, `src/hooks/useClothingState.js`
- **Time est:** 15 min

---

## Phase 2: SVG Body Model & Viewer

### Task 2.1: Create parametric 2D body SVG component
- Build `<BodySVG measurements={measurements} view="front" />` component
- Render body shapes (head, torso, arms, legs) as SVG primitives:
  - Head: `<circle cx={centerX} cy={headY} r={headRadius} fill="#D4A574" />`
  - Torso: `<rect x={torsoX} y={torsoY} width={torsoWidth} height={torsoHeight} fill="#D4A574" />`
  - Left arm: `<rect>` positioned at shoulder
  - Right arm: `<rect>` positioned at shoulder
  - Left leg: `<rect>` positioned at hip
  - Right leg: `<rect>` positioned at hip
- Import dimensions from `bodyCalculations.js`
- Support two views: `view="front"` (symmetrical) and `view="side"` (profile)
- **Output:** `src/components/BodySVG.jsx`
- **Time est:** 30 min (most complex in Phase 2, but still simple)

### Task 2.2: Create SVG viewer container component
- Build `<SVGViewer children={...} />` wrapper
- Simple `<svg viewBox="0 0 200 400">` container
- Add white/neutral background
- Add view toggle buttons (Front / Side)
- **Output:** `src/components/SVGViewer.jsx`
- **Time est:** 15 min

### Task 2.3: Integrate body model into App
- Update `src/App.jsx` to render form (placeholder) + `<SVGViewer><BodySVG /></SVGViewer>`
- Wire up measurements state → pass to BodySVG
- **Output:** Working 2D body viewer with view toggle
- **Time est:** 10 min

---

## Phase 3: Clothing Items & Interaction

### Task 3.1: Create clothing SVG templates
- Build `<ClothingSVG type="shirt" | "pants" | "dress" measurements={measurements} color={color} />` component
- Implement each type as simple SVG shapes:
  - **Shirt:** Overlay rectangle (width = chest, height = torso height × 0.8) over torso
  - **Pants:** Two rectangles for legs (width = hip/2, height = leg length)
  - **Dress:** Tapered shape (trapezoid or path) from chest to hip, length = height × 0.6
- Use color prop for fill
- **Output:** `src/components/ClothingSVG.jsx`
- **Time est:** 25 min

### Task 3.2: Create clothing selector UI
- Build `<ClothingSelector onSelect={(type, color) => {...}} />` component
- Show 3–4 preset clothing items (shirt, pants, dress) with color picker per item
- Toggle: click to enable/disable, color picker to change color
- **Output:** `src/components/ClothingSelector.jsx`
- **Time est:** 20 min

### Task 3.3: Render clothing in SVG viewer
- Update `<SVGViewer>` to conditionally render `<ClothingSVG />` components
- Layer order: body first, then clothing on top
- Real-time updates as user changes clothing/colors
- **Output:** Visible clothing overlays on 2D body
- **Time est:** 15 min

---

## Phase 4: User Input & Persistence

### Task 4.1: Create measurement input form
- Build `<MeasurementForm measurements={measurements} onChange={setMeasurements} />` component
- Input fields: height, chest, waist, hip, shoulderWidth, armLength, legLength (all cm)
- Validation: ranges (140–220 cm height, etc.), number type
- Add "Load Defaults" button to reset
- **Output:** `src/components/MeasurementForm.jsx`
- **Time est:** 20 min

### Task 4.2: Wire localStorage to App state
- Update `<App>` to use `useLocalStorage` hooks
- Auto-save measurements + clothing selections when they change
- Load from localStorage on app start (or use defaults if empty)
- **Output:** Persistent state across page refreshes
- **Time est:** 10 min

### Task 4.3: Layout & styling
- Create top-level layout: form on left, SVG viewer on right (desktop) or stacked (mobile)
- Use Tailwind for responsive grid
- Add header (title, subtitle)
- Ensure SVG viewer has proper aspect ratio & sizing
- **Output:** Clean, functional UI layout
- **Time est:** 15 min

---

## Phase 5: Polish & Testing (Optional)

### Task 5.1: Test body proportions
- Verify body looks correct across different measurement ranges (small → large)
- Check that clothing overlays align properly
- Adjust canvas dimensions or scale multipliers if needed

### Task 5.2: UX polish
- Add subtle instructions ("Enter your measurements to get started")
- Ensure form labels are clear (include units: cm)
- Fine-tune color picker UX
- Test on mobile (responsive layout)

### Task 5.3: Visual refinement
- Adjust colors (skin tone, background, text)
- Add subtle shadows or strokes to SVG shapes for definition
- Ensure contrast is accessible

---

## Implementation Order (Suggested)

**Week 1 (quick):**
1. Phase 1 (scaffolding) — 40 min
2. Phase 2 (2D body + viewer) — 55 min
3. Phase 3 (clothing) — 60 min

**Week 1–2:**
4. Phase 4 (input + persistence) — 45 min
5. Phase 5 (polish) — 30 min

**Total est:** ~3–4 hours hands-on coding (or ~1–2 hours with AI coder doing most work)

---

## Handoff Notes for AI Coding (Cursor, Claude Code, etc.)

**Each task can be assigned independently.** Provide:
1. This task description
2. The body calculation utilities (from Task 1.2)
3. The component it should integrate with

Example handoff:
> "Create `<BodySVG measurements={measurements} view="front">` component (Task 2.1).
> Render SVG primitives for head (circle), torso (rectangle), arms (rectangles), legs (rectangles).
> Use skin tone fill (#D4A574).
> Import dimensions from `src/utils/bodyCalculations.js`.
> Support two views: 'front' (symmetrical) and 'side' (profile silhouette)."

---

## SVG Coordinates Quick Reference

For front view (viewBox = "0 0 200 400"):
- Center X = 100 (canvas midpoint)
- Head Y = ~15–20
- Torso Y = ~35–40
- Leg Y = ~170–180
- Shoulder spacing = ~70px (from center ±35 each)
- Hip spacing = ~75px (from center ±37.5 each)

Adjust based on visual feedback after first render.

---

## Quick Comparison: SVG vs 3D

| Task | 3D (Three.js) | 2D (SVG) |
|------|---------------|----------|
| **Task 2.1 (Body Model)** | 45 min | 30 min |
| **Task 2.2 (Viewer)** | 30 min | 15 min |
| **Task 3.1 (Clothing)** | 40 min | 25 min |
| **Total (Phases 1–4)** | ~5 hours | ~3 hours |

**2D is ~40% faster** → great for side projects!

---

## Tips for 2D SVG Development

✅ **Do:**
- Use React's built-in `<svg>` JSX support directly
- Test `viewBox` scaling on different screen sizes
- Use `transform="translate(x, y)"` for positioning
- Leverage Tailwind for responsive container sizing

❌ **Avoid:**
- Complex SVG paths initially (stick to simple shapes)
- CSS transforms on SVG (use SVG attributes instead)
- External SVG files (generate inline in React)

---

## Debugging Tips
- Use browser DevTools to inspect SVG elements
- Log canvas dimensions to console: `console.log(computeCanvasDimensions(measurements))`
- Temporarily change SVG fills to bright colors to see boundaries
- Test with extreme measurements (very short, very tall) to catch edge cases
