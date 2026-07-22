# Design System — Clothing Visualization MVP

## Visual Tone
**Clean, minimal, fashion-forward.**
- Focus on the 3D body & clothing — UI recedes into background
- Neutral palette with subtle accents
- Plenty of white space
- Modern, no skeuomorphism

---

## Color Palette

### Neutrals (UI)
- **Background**: `#FAFAFA` (off-white, not pure white for eye comfort)
- **Surface**: `#FFFFFF` (cards, inputs, panels)
- **Text Primary**: `#1A1A1A` (near-black, readable)
- **Text Secondary**: `#808080` (muted, for hints/labels)
- **Border**: `#E0E0E0` (subtle dividers)

### Accents
- **Primary Action**: `#000000` (bold, confidence)
- **Hover/Active**: `#333333` (slightly lighter for interaction)
- **Success/Confirmation**: `#4CAF50` (if needed for feedback)

### 2D SVG Elements
- **Body Fill (Skin Tone)**: `#D4A574` (warm, neutral; user can customize later)
- **Body Stroke (optional)**: `#C9956A` (slightly darker, for definition)
- **Stroke Width**: 1–2px (subtle outline)
- **Background (SVG canvas)**: `#FFFFFF` (clean, no distractions)

---

## Typography

### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
```
(System fonts = fast, familiar, no font loading lag)

### Sizes & Hierarchy
- **Display/Title** (`<h1>`): `2rem` (32px), `font-weight: 600`, `line-height: 1.2`
  - Eg. "Outfit Visualizer" page title
- **Heading** (`<h2>`): `1.25rem` (20px), `font-weight: 600`, `line-height: 1.3`
  - Section headers (Measurements, Clothing)
- **Body** (`<p>`, inputs, labels): `1rem` (16px), `font-weight: 400`, `line-height: 1.5`
  - Default readable text
- **Small** (hints, captions): `0.875rem` (14px), `font-weight: 400`, `line-height: 1.4`, `color: #808080`
  - Input hints, unit labels

---

## Component Styling

### Layout Container
```css
/* Main app grid */
.app-container {
  display: grid;
  grid-template-columns: 1fr 2fr; /* Form left, viewer right */
  gap: 2rem;
  padding: 2rem;
  max-width: 1600px;
  margin: 0 auto;
  background: #FAFAFA;
}

/* Mobile: stack vertically */
@media (max-width: 768px) {
  grid-template-columns: 1fr;
}
```

### Form Panel (Measurement Input)
```css
.form-panel {
  background: #FFFFFF;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08); /* subtle shadow */
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #1A1A1A;
}

input[type="number"] {
  width: 100%;
  padding: 0.75rem;
  font-size: 1rem;
  border: 1px solid #E0E0E0;
  border-radius: 4px;
  transition: border-color 150ms;
}

input[type="number"]:focus {
  outline: none;
  border-color: #1A1A1A;
  box-shadow: 0 0 0 2px rgba(0,0,0,0.05);
}
```

### Buttons
```css
.btn {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 150ms ease;
}

.btn-primary {
  background: #000000;
  color: #FFFFFF;
}

.btn-primary:hover {
  background: #333333;
}

.btn-secondary {
  background: #FFFFFF;
  color: #1A1A1A;
  border: 1px solid #E0E0E0;
}

.btn-secondary:hover {
  border-color: #1A1A1A;
  background: #FAFAFA;
}

.btn-small {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}
```

### 2D SVG Viewer Container
```css
.viewer-container {
  background: #FFFFFF;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  overflow: hidden;
  aspect-ratio: 1 / 1.5; /* Portrait, good for body visualization */
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
  display: flex;
  align-items: center;
  justify-content: center;
}

svg {
  display: block;
  width: 100%;
  height: 100%;
  max-width: 100%;
}
```

### Clothing Selector Panel
```css
.clothing-selector {
  background: #FFFFFF;
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 1.5rem;
  box-shadow: 0 1px 3px rgba(0,0,0,0.08);
}

.clothing-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.clothing-item {
  padding: 1rem;
  border: 2px solid #E0E0E0;
  border-radius: 6px;
  text-align: center;
  cursor: pointer;
  transition: all 150ms ease;
  background: #FAFAFA;
}

.clothing-item:hover {
  border-color: #1A1A1A;
  background: #FFFFFF;
}

.clothing-item.active {
  border-color: #000000;
  background: #FFFFFF;
  box-shadow: 0 2px 6px rgba(0,0,0,0.12);
}

.clothing-name {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #1A1A1A;
}

.color-picker {
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
```

### Camera Control Buttons
```css
.camera-controls {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
  flex-wrap: wrap;
}

.camera-btn {
  flex: 1;
  min-width: 80px;
  padding: 0.5rem;
  font-size: 0.875rem;
  background: #FFFFFF;
  border: 1px solid #E0E0E0;
  border-radius: 4px;
  cursor: pointer;
  transition: all 150ms ease;
}

.camera-btn:hover {
  border-color: #1A1A1A;
}

.camera-btn.active {
  background: #000000;
  color: #FFFFFF;
  border-color: #000000;
}
```

---

## Responsive Design

### Desktop (1024px+)
- Two-column layout (form + viewer side-by-side)
- Viewer aspect ratio 4:5 (portrait)
- Comfortable spacing

### Tablet (768px–1023px)
- Stacked layout (form above viewer, both full width)
- Viewer aspect ratio 3:4
- Reduced padding

### Mobile (< 768px)
- Full-width stack
- Form inputs use full width
- Viewer aspect ratio 1:1 (square, for smaller screens)
- Reduced font sizes (use 0.9× scale)

---

## Interaction States & Feedback

### Form Inputs
- **Idle**: Border `#E0E0E0`, neutral
- **Focus**: Border `#1A1A1A`, subtle glow (`box-shadow: 0 0 0 2px rgba(0,0,0,0.05)`)
- **Invalid**: Border `#E53935` (red), error message below

### Buttons
- **Hover**: Background shade darkens 15–20%
- **Active/Pressed**: Slight inset shadow or opacity change
- **Disabled**: Opacity 50%, cursor not-allowed

### Clothing Items
- **Hover**: Border brightens, slight lift shadow
- **Active**: Bold border, stronger shadow

---

## Spacing & Layout Scale
Use 8px base unit:
- `gap`, `margin`, `padding`: multiples of 0.5rem (8px), 1rem (16px), 1.5rem (24px), 2rem (32px)
- Corner radius: 4px (small), 8px (medium), 12px (large)
- Shadows: subtle (1px offset, 3px blur), medium (2px offset, 8px blur)

---

## Accessibility Notes
- Minimum contrast ratio 4.5:1 for text (met by neutrals + black)
- Input labels always associated with inputs (`<label htmlFor="...">`)
- Keyboard navigation: tab through form, arrow keys in 3D (if added)
- Color not sole indicator (use borders, labels, text for states)

---

## 2D SVG Rendering Aesthetic

### SVG Shape Styling
- **Body Shapes**: Fill `#D4A574` (skin), stroke `#C9956A` (optional, width 1.5px for definition)
- **Clothing Shapes**: Fill from color picker (no stroke, or subtle stroke matching body)
- **Anti-aliasing**: SVG handles natively; renders crisp at any size

### View Modes
- **Front View**: Symmetrical body, facing viewer (straightforward)
- **Side View**: Profile silhouette (rotate positioning, narrower depth)
  - Head drawn as smaller circle (profile doesn't show full head width)
  - Torso as narrower rectangle
  - Arms behind or overlapping (optional, for simplicity)

### Responsive SVG
- Use `preserveAspectRatio="xMidYMid meet"` for viewBox
- Container grows/shrinks; SVG maintains aspect ratio
- Touch-friendly on mobile (no hover states in SVG itself, use CSS around it)

### Clothing Overlay Strategy
- Clothing SVG elements drawn after body (z-order via DOM)
- Same fill color as picker, opacity 0.95 (slightly transparent for subtle depth)
- Stroke: `#E0E0E0` (1px, optional separator from body)

---

## Iteration Notes
- If body feels flat, add subtle stroke outlines (1–2px) to define edges
- If clothing colors feel washed out, check color picker output (HSL might work better than HEX)
- Clothing alignment: adjust Y/X positioning if clothes don't sit right on body
- Mobile responsiveness: test on various screen sizes; SVG should scale fluidly
- View toggle: Front/Side button should be obvious (use primary/secondary button states)
