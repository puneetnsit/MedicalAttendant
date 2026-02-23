# Medical Attendant

Next.js app with **shadcn/ui** and a clean SaaS theme (rounded cards, subtle shadows).

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (New York style, Zinc base, CSS variables)

## Theme

- **Rounded corners**: `--radius: 0.75rem` (cards use `rounded-xl`)
- **Subtle shadows**: `--shadow-card` and `--shadow-card-hover` on cards
- Light/dark mode via `.dark` class on `<html>`

## Run

Requires **Node.js 18+** (Next.js and shadcn tooling need it). If you see install errors on an older Node, upgrade Node or run:

```bash
npm install --ignore-scripts
```

Then:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add more shadcn components

```bash
npx shadcn@latest add <component>
```

Example: `npx shadcn@latest add input dialog`
