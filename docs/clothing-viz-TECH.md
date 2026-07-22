# Technical Architecture — Clothing Visualization MVP (2D SVG Approach)

## Why 2D SVG Instead of 3D?

✅ **Advantages:**
- Simpler implementation → faster iteration
- Lightweight (no Three.js bundle)
- Works perfectly on mobile (no GPU concerns)
- SVG is scalable, responsive, crisp at any screen size
- Easier to debug & adjust proportions
- Better accessibility (SVG is semantic)

❌ **Trade-off:**
- No 3D rotation (but side-view + front-view presets work well)
- Flatter visual (but stylish 2D design can look modern)

---

## Stack Choice

### Frontend Framework
**React** (hooks) — simple state management, component-based

### Visualization
**SVG (Scalable Vector Graphics)**
- Rendered via React JSX (`<svg>`, `<circle>`, `<rect>`, `<path>`)
- No external 3D library needed
- Dynamic parametric generation (measurements → SVG dimensions)

### UI Framework
**Tailwind CSS** — styling, layout

### State Management
**React Hooks** (useState, useContext) — sufficient for MVP

### Storage
**localStorage** — persist measurements + clothing selections

### Build Tool
**Vite** + **React** starter template

---

## Data Model

### User Measurements (cm)
```javascript
{
  height: number,        // 140–220
  chest: number,         // 70–140
  waist: number,         // 60–130
  hip: number,           // 70–150
  shoulderWidth: number, // 35–50
  armLength: number,     // 40–85
  legLength: number      // 50–110
}
```

### Clothing Item Template
```javascript
{
  id: string,
  type: "shirt" | "pants" | "dress",
  color: string,         // hex color
  // Scaling adjustments per measurement
  scaleRules: {
    chest: (measurement) => scale,
    waist: (measurement) => scale,
    // ... etc
  }
}
```

### SVG Dimensions (in canvas units, e.g., 0–200 width, 0–400 height)
```javascript
{
  viewBox: "0 0 200 400",  // Normalized canvas size
  // Computed proportions from measurements:
  canvasHeight: 400,       // Fixed for consistent proportions
  canvasWidth: 200,        // Fixed
  // Body coordinates (relative to canvas):
  headY: 20,               // Head top
  headRadius: 15,
  torsoY: 50,              // Torso start
  torsoHeight: 120,
  torsoWidth: 60,
  armStartY: 55,
  armLength: 90,
  legStartY: 170,
  legLength: 110,
  // Spacing & alignment
  shoulderSpacing: 70,
  hipSpacing: 75
}
```

---

## 2D Body & Clothing Geometry

### SVG Rendering Strategy
**Simple geometric shapes** (circles, rectangles, paths) positioned to form:
- Head: Circle
- Torso: Rectangle (or trapezoid for tapered waist)
- Arms: Rectangles or lines with thickness
- Legs: Rectangles or lines with thickness
- Clothing: Overlaid shapes (same primitives, different colors)

### Body Model (Front View)
```
       O          ← Head (circle)
      /|\         ← Arms (rectangles)
      | |         ← Torso (rect, width = chest)
      |T|         ← Clothing overlay
     / | \        ← Waist (narrower)
    |   |         ← Legs (two rects)
    |   |         ← Pants overlay
```

### Parametric Dimensions
```javascript
const computeCanvasDimensions = (measurements) => {
  const canvasHeight = 400; // Fixed, represents full height
  const pxPerCm = canvasHeight / measurements.height; // Scale factor

  return {
    viewBox: "0 0 200 400",
    canvasHeight: 400,
    canvasWidth: 200,
    // Head
    headRadius: Math.max(8, measurements.shoulderWidth * pxPerCm * 0.15),
    headY: 15,
    // Torso
    torsoStartY: 35,
    torsoHeight: (measurements.height * 0.4) * pxPerCm, // ~40% of body
    torsoWidth: measurements.chest * pxPerCm * 0.8, // Chest, scaled to fit canvas
    waistWidth: measurements.waist * pxPerCm * 0.7,
    // Arms
    armStartY: 40,
    armLength: (measurements.armLength * 0.8) * pxPerCm,
    armThickness: Math.max(3, measurements.chest * pxPerCm * 0.1),
    // Legs
    legStartY: torsoStartY + torsoHeight,
    legLength: measurements.legLength * pxPerCm,
    legWidth: measurements.hip * pxPerCm * 0.25,
  };
};
```

### Clothing Overlays
**Shirt:**
- Rectangle: width = torso width, height = torso height × 0.8, color = shirt color
- Positioned over torso

**Pants:**
- Two rectangles (left & right leg), color = pants color
- Width = hip width / 2, height = leg length

**Dress:**
- Tapered shape (wider at top, narrower at bottom), color = dress color
- Height = height × 0.6 (knee-ish)

---

## Component Architecture

```
<App>
  ├── <MeasurementForm />       // Input body measurements
  ├── <ClothingSelector />      // Pick clothing items, colors
  └── <SVGViewer>              // SVG canvas
      ├── <BodySVG />           // Parametric 2D body
      ├── <ClothingSVG />       // Dynamically generated clothing
      └── <ViewToggle />        // Front / Side view presets
```

---

## User Flow (MVP)

1. User lands → sees form for measurements (or defaults)
2. Inputs measurements (height, chest, waist, hip, arm length, leg length)
3. **Front view** of 2D body + clothing renders in SVG canvas
4. Clothing selector shows preset items with color picker
5. User picks clothing, color → real-time SVG update
6. **View toggle** button switches to side view (simple profile silhouette)
7. Auto-save measurements + selections to localStorage

---

## SVG Rendering Performance
- SVG is lightweight (no GPU needed)
- DOM updates efficient for React (React re-renders only changed elements)
- No image loading or compression
- Scales infinitely without quality loss

---

## File Structure
```
src/
├── components/
│   ├── App.jsx
│   ├── MeasurementForm.jsx
│   ├── ClothingSelector.jsx
│   └── SVGViewer.jsx
│       ├── BodySVG.jsx
│       └── ClothingSVG.jsx
├── utils/
│   ├── bodyCalculations.js
│   └── clothingTemplates.js
├── hooks/
│   ├── useLocalStorage.js
│   └── useClothingState.js
└── App.css (or use Tailwind)
```

---

## Key Differences from 3D Approach

| Aspect | 3D (Three.js) | 2D (SVG) |
|--------|---------------|----------|
| **Rotation** | Full 3D orbit | Front/Side presets |
| **Performance** | GPU-dependent | CPU (very lightweight) |
| **Bundle Size** | ~150KB (Three.js) | ~0 (SVG native) |
| **Mobile** | Potential GPU throttle | Excellent, instant |
| **Dev Time** | ~4–5 hours | ~2–3 hours |
| **Visual Appeal** | Realistic, detailed | Modern, stylized |
| **Adjustment Speed** | Slower (3D math) | Quick (simple geometry) |

---

## Future Enhancements (v2+)
- **Pose variants:** Standing, sitting, arm positioning
- **Multiple body types:** Athletic, curvy, petite, tall (body shape selector)
- **Side view + front view toggle** (already in scope)
- **Animated transitions:** Smooth color/measurement updates
- **Preset outfits:** Save combinations
- **Export:** Screenshot of outfit combo
- **Pattern/texture:** Simple stripes or prints on clothing (SVG patterns)
