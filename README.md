# Mockova frontend

Mockova books college students a live, one-hour mock interview with a verified working professional.
This is the website frontend.

## Stack

- Vite + React 19
- Tailwind CSS 4, with the Mockova design tokens in `src/index.css` and `src/styles/mockova.css`
- `motion`, React Bits components (`src/components/reactbits/`) and Lenis for the motion

## Run it

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 8137
```

Then open http://127.0.0.1:8137. The design system gallery is at `#/design`.

## Folders

- `src/components/mockova/`: the Mockova components (Button, ExpertCard, SlotPicker, ExpertOrbit and more)
- `src/components/reactbits/`: React Bits components (BlurText, RotatingText, Magnet, SpotlightCard, CountUp)
- `src/pages/`: Landing page and design system page
- `src/data/sample.js`: placeholder content

Photos are Unsplash stock images used as placeholders, not real experts. The backend is not connected yet.
