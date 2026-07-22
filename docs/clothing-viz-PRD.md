# Clothing Visualization Web App — PRD

## Problem
Fashion enthusiasts sering ragu saat ingin beli baju online karena:
- Tidak tahu cara baju akan terlihat di badan mereka
- Photo model di listing tidak selalu representatif dengan body mereka
- Kesalahan ukuran → return hassle

## Solution
Web app yang memungkinkan user:
1. Input body measurements (tinggi, chest, waist, hip, sleeve length, dll)
2. Visualisasi 3D body sesuai measurements mereka
3. Try-on virtual clothing items (shirt, pants, dress templates)
4. Rotate, zoom, inspect dari berbagai angle

## Target Market
**Fashion enthusiasts umum** — orang yang suka eksperimen styling dan ingin confidence lebih sebelum beli online.

## MVP Scope

### Core Features
1. **Body Input & Parametric Generation**
   - Simple form: tinggi, chest, waist, hip, sleeve length, inseam
   - Generate 3D body model dari measurements (simplified geometric shapes)
   - Store measurements locally (localStorage)

2. **3D Clothing Templates**
   - 3–4 preset clothing items (basic shirt, pants, dress)
   - Hardcoded shapes yang adjust ke body measurements
   - Warna customizable (color picker)

3. **3D Viewer**
   - Real-time rotation (mouse drag)
   - Zoom in/out
   - Top-down, front, side camera presets
   - Lighting simple (ambient + directional)

4. **Session Persistence**
   - Save measurements + clothing selections ke localStorage
   - Quick reload same state

### Out of Scope (v2)
- Detailed fabric physics/draping simulation
- Custom clothing import
- Social sharing/wardrobe management
- Real e-commerce integration
- Advanced body shape customization (body type selector)

---

## Success Metrics (MVP)
- User dapat input measurements dan lihat 3D body yang resonates (feels like "itu badan gua!")
- User dapat explore 2–3 outfit combinations dalam <2 min
- Smooth performance di desktop (60fps)

## Timeline
**Side project pacing** — no strict deadline, iterate based on learning.
