# Chamreun Vira — Portfolio

A personal developer portfolio built with Next.js, React, and Tailwind CSS. The design leans into a notebook / graph-paper aesthetic: hand-drawn dividers, sticky-note accents, mono annotations, and a red "pen" highlight color. It ships as a static-first site with a few small server routes.

**Live:** [chamreunvira.me](https://chamreunvira.me)

## Features

- **Single-page home** with sections for activity, projects, professional summary, journey (career + education), tech stack, blog, and contact.

- **GitHub activity** — contribution heatmap plus repo language breakdown and recently pushed repos, fetched server-side with ISR-style revalidation.

- **Project case studies** at `/projects/[slug]` with screenshot galleries and a full-screen lightbox (keyboard + swipe-free navigation, focus handling, scroll locking).

- **Blog** at `/blog/[slug]` with typed content blocks (paragraph, heading, list, code, quote) and copy-to-Markdown / copy-as-AI-prompt actions.

- **Contact form** that delivers messages to Telegram through a server route, with a honeypot field and length limits.

- **Command palette** (`Ctrl/⌘ + K`) for jumping to sections, projects, and posts, copying the email, toggling the theme, and opening the résumé.

- **Light / dark / system theme** stored in `localStorage`, applied before first paint to avoid a flash.

- **SEO** — metadata, Open Graph/Twitter cards, JSON-LD `Person` and `WebSite` schema, `robots.ts`, and `sitemap.ts`.

- **Accessibility** — skip link, labeled landmarks, visible focus styles, reduced-motion support, and keyboard-operable dialogs.

## Tech Stack

| Layer        | Tools                                           |
| ------------ | ----------------------------------------------- |
| Framework    | Next.js 16 (App Router), React 19               |
| Language     | TypeScript (strict)                             |
| Styling      | Tailwind CSS v4, CSS custom properties          |
| Motion       | Framer Motion                                   |
| Icons        | lucide-react, local SVGs                        |
| Runtime / PM | Bun (lockfile committed), Node.js 20+ works too |
| Hosting      | Vercel                                          |

## Getting Started

### Prerequisites

- Node.js 20+ or Bun 1.x
- A Telegram bot (only needed for the contact form)

### Install and run

```bash
bun install
bun run dev
```

The site runs at [http://localhost:3000](http://localhost:3000).

With npm instead:

```bash
npm install
npm run dev
```

### Environment variables

Create `.env.local` (gitignored) with:

```dotenv
# Required for the contact form to deliver messages
TELEGRAM_BOT_TOKEN=123456:your-bot-token
TELEGRAM_CHAT_ID=your-chat-id
```

To get the Telegram values: create a bot with [@BotFather](https://t.me/BotFather), send it a message, then read the `chat.id` from `https://api.telegram.org/bot<TOKEN>/getUpdates`. Without these variables the contact route returns a configuration error, and the rest of the site still works.

## Scripts

| Command             | Description                |
| ------------------- | -------------------------- |
| `bun run dev`       | Start the dev server       |
| `bun run build`     | Production build           |
| `bun run start`     | Serve the production build |
| `bun run typecheck` | Run `tsc --noEmit`         |

## Project Structure

```text
app/
  layout.tsx            # fonts, theme init, JSON-LD, header/footer
  page.tsx              # home page section order
  globals.css           # palette variables, graph-paper utility, base styles
  api/contact/route.ts  # Telegram contact endpoint
  projects/[slug]/      # project case study pages
  blog/[slug]/          # blog post pages
  sitemap.ts, robots.ts # SEO routes
components/
  layout/               # header, footer, command palette
  sections/             # home page sections
  ui/                   # lightbox, tape, annotations, dividers, chips
  theme/                # theme provider and toggle
  icons/                # custom contact icons
data/                   # all site content (profile, projects, blog, stack, experience)
hooks/                  # scroll progress, active section, clipboard, dismissible
lib/                    # helpers (cn, formatting, markdown/prompt export, GitHub skills)
types/                  # shared TypeScript interfaces
public/                 # images, project screenshots, icons, résumé PDFs
```

## Editing Content

The site is data-driven — you rarely need to touch components to update content.

- **Profile, contact links, photo:** `data/profileData.ts`
- **Projects (title, tagline, gallery, tech stack, links):** `data/projectData.ts`
- **Blog posts:** `data/blogData.ts`
- **Tech stack chips and brand colors:** `data/techSkillData.ts`
- **Career, education, awards:** `data/experienceData.ts`
- **Images and résumé PDFs:** `public/images`, `public/projects`, `public/blog-thumbnail`

Shared shapes live in `types/index.ts`. New project or blog entries are picked up automatically by the index pages, sitemap, and command palette.

### Styling notes

Colors are CSS variables in `app/globals.css` (`--paper`, `--card`, `--ink`, `--ink-soft`, `--pen`) exposed as Tailwind tokens in `tailwind.config.ts`. Use the tokens instead of raw hex values so light and dark themes stay in sync. Section spacing is `py-24` for consistency.

## Deployment

The repo deploys to Vercel with `vercel.json` (`bun run build`). Add the environment variables from above in the project settings, then push to `main`.

Any Node host works too:

```bash
bun run build
bun run start
```

Note: `app/api/contact/route.ts` uses the Node.js runtime and `node:https`, so it cannot run on the Edge runtime.

## License

Personal project — the code is public for reference, but the written content, images, and résumé are not licensed for reuse.

## Contact

- Email: [virachamreun@gmail.com](mailto:virachamreun@gmail.com)
- GitHub: [@ChamreunVira](https://github.com/ChamreunVira)
- LinkedIn: [chamreun-vira](https://www.linkedin.com/in/chamreun-vira-110a40414/)
- Telegram: [@ChamreunVira](https://t.me/ChamreunVira)
