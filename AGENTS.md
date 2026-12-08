# Agents

## Design

- Visual system lives in [`DESIGN.md`](./DESIGN.md) (OpenAI-inspired analysis from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md)).
- Encode tokens in `app/assets/css/main.css` (`@theme`) and reuse them — do not invent new chrome colors.
- Chrome is near-monochrome (`ink` / `canvas` / `soft-cloud`). Color belongs only in imagery / gradient meshes.
- Controls are pills (`rounded-full`); content surfaces use soft 6px corners.
- Typography substitute: Plus Jakarta Sans with negative tracking on ≥16px roles.

## Stack

- Nuxt 4 + Tailwind CSS v4 (`@tailwindcss/vite`)
- App directory under `app/`
