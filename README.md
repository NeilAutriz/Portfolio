# Mark Neil Autriz · Portfolio

Personal portfolio of **Mark Neil Autriz**, AI Product Builder & Full-Stack Engineer.

**Live:** [mnautriz.vercel.app](https://mnautriz.vercel.app)

Built with Next.js 13 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Highlights

- **"Ask about Mark" chatbot**: answers questions about experience, projects, skills and contact details. Works out of the box with a built-in answer engine; streams answers from Claude when `ANTHROPIC_API_KEY` is set.
- **Light and dark themes**: follows the visitor's OS setting, remembers their choice, and switches with a circular reveal.
- **Opening "blink" intro**: plays once per browser session and is skipped for visitors who prefer reduced motion.
- **Effects**: interactive neural-network canvas, cursor spotlight, 3D-tilt portrait, scroll-driven text reveal, animated counters, marquees, and a timeline that fills as you scroll.
- **Product mockups built in code**: AI Brain, AI Punch List, KalingaLink and ISKOlarship.
- **Responsive** from 320 px phones to wide desktops.
- **SEO**: page title, description, Open Graph and Twitter cards.

## Getting started

Requires Node.js 18.17 or later.

```bash
npm ci          # install exact dependency versions from package-lock.json
npm run dev     # http://localhost:3000
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build (respects `PORT`) |
| `npm run typecheck` | TypeScript check only |

## Editing content

All copy lives in **`lib/data.ts`**: profile, experience, projects, impact numbers, skills, education and testimonials. The chatbot reads the same file, so its answers stay in sync with the site.

Other files you might want to update:

- `public/Mark_Neil_Autriz_Resume.pdf`: the résumé behind every "Résumé" button. Old `/RESUME.pdf` and `/Autriz_Resume.pdf` links redirect to it (see `next.config.js`).
- `public/images/portrait-professional.jpg` and `public/images/portrait-graduation-toga.jpg`: the hero and About photos.
- `public/logo.png`, `public/favicon.ico` and `public/apple-touch-icon.png`: logo and icons.

## Chatbot

| Part | File |
| --- | --- |
| API route (streams plain text) | `app/api/chat/route.ts` |
| Built-in answer engine (no key needed) | `lib/assistant/localAnswer.ts` |
| Claude system prompt + fact sheet | `lib/assistant/profileContext.ts` |
| UI: hero panel + floating launcher | `components/chat/` |

To enable Claude, copy `.env.example` to `.env.local` and set `ANTHROPIC_API_KEY`, or add the variable in your Vercel or Railway project settings. The route uses `claude-opus-5-5` at low effort, with a 4,096-token reply cap, prompt caching on the fact sheet, and server-side fallbacks. It limits message length and history, and rate-limits each IP on a best-effort basis. If Claude is unavailable, the built-in engine answers instead.

## Theming

The palette is defined in `tailwind.config.js`:

- `brand`, `flare` and `gold` are aliases for Tailwind's orange, rose and amber.
- Semantic tokens (`canvas`, `fg`, `line` and `accent`) are CSS variables defined in `app/globals.css`, with separate light and dark values.

## Project structure

```
app/                 layout (metadata, fonts, theme + intro scripts), page, API route
components/
  chat/              chatbot UI and shared conversation store
  layout/            Navbar, Footer
  sections/          Hero, About, Impact, Experience, Projects, Skills, Testimonials, Contact
  ui/                reusable pieces (Reveal, SpotlightCard, Counter, Marquee, ThemeToggle, IntroBlink…)
lib/                 data.ts (content), assistant/, hooks, scripts, utils
public/              images, résumé, icons
```

## Deployment

- **Vercel**: project `portfolio`, served at [mnautriz.vercel.app](https://mnautriz.vercel.app). Deploy with `vercel --prod`, or push to the connected Git branch.
- **Railway**: project `portfolio`, served at [portfolio-production-1e2180f2.up.railway.app](https://portfolio-production-1e2180f2.up.railway.app). The default Node builder detects Next.js and runs `npm run build` then `npm start`. Deploy with `railway up`.

Set `ANTHROPIC_API_KEY` in either platform to switch the chatbot to Claude. Without it, the built-in answers are used.

## License

MIT
