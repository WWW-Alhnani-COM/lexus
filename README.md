# Lexus LX 700h — Interactive Experience

Premium Arabic-first, RTL automotive experience for the 2025 Lexus LX 700h.

## Stack
- React 19
- Vite 7
- TypeScript
- Native scroll-driven frame sequence (no animation dependency)

## Experience
- Responsive luxury navigation with mobile menu.
- Arabic RTL hero and editorial content sections.
- Scroll-pinned 20-frame vehicle sequence.
- Frame index follows scroll progress in both directions.
- Three editorial chapters, feature cards, and technology section.
- Champagne-gold accents, charcoal studio palette, Noto Sans Arabic + Inter.
- Respects reduced-motion preferences.

## Vehicle frames
All 20 frames are stored directly in `public/images/`:
`ezgif-frame-001.jpg` through `ezgif-frame-020.jpg`.

The experience preloads the ordered frame set and displays the corresponding frame according to the scroll position of the pinned experience section.

## Local development
```bash
npm install
npm run dev
npm run lint
npm run build
```
