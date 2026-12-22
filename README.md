# Lexus — Interactive Automotive Experience

A premium interactive website for the Lexus LX 700h 2025, built with React, Vite and TypeScript.

## Technology
- React
- Vite
- TypeScript

## Project direction
The experience is designed around the five approved vehicle views:
1. Front Left — 45°
2. Left Side — 90°
3. Rear — 180°
4. Right Side — 90°
5. Front Right — 45°

The hero composition keeps the vehicle to one side with clear space for copy: vehicle on the right at the opening scene, then on the left in the next scene. The studio background remains visually consistent. Scroll-driven frame playback will be implemented after the MP4 frame assets are prepared and reviewed.

## Getting started
The application scaffold is being added in the setup branch. Once available:

```bash
npm install
npm run dev
```

## Asset guidance
Do not commit source videos or large unreviewed frame archives. Place reviewed, optimized sequence assets under `public/` using an ordered naming convention such as `frame-0001.jpg`.

## Project status
Repository foundation in progress. Final vehicle media, scroll sequence, and visual tuning are intentionally not included yet.
