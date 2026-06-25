# This is NOT the Next.js you know

This version (Next.js 16) has breaking changes — APIs, conventions, and file structure may all
differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before
writing any code. Heed deprecation notices.

# VA Launchpad

Premium front-end prototype: an immersive VA-training SaaS. Mock data + simulated AI, no backend.

- Stack: Next.js 16 (App Router) · React 19 · Tailwind v4 (CSS-variable theming) · Framer Motion 12
  · next-themes · lucide-react · clsx + tailwind-merge.
- Theming: CSS variables flip under `.dark` (see `app/globals.css`). next-themes persists choice.
- i18n: lightweight `lib/i18n.ts` dictionaries (en/tl) + `useT()` via `LanguageProvider`.
- Run: `npm run dev` → http://localhost:3000
