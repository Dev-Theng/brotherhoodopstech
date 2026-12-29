# Brotherhood OpsTech website

Bilingual (English and Khmer) corporate website built with Next.js App Router, TypeScript, Tailwind CSS 4, shadcn-style UI components on Radix, Framer Motion, next-intl, React Hook Form and Zod.

## Install and run

Requires Node.js 22.6 or newer (the tests run TypeScript directly).

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |
| `npm test` | Form validation, spam protection and EN/KH translation parity |

## Before you launch

- [ ] Add your Telegram username, WhatsApp number, address and social links in `src/config/company.ts`. Empty values show as "Coming soon" and their icons lead to the contact page.
- [ ] Set `mapQuery` to your office address.
- [ ] Configure Telegram or email (below). **Without one, the live forms show an error instead of losing enquiries.**
- [ ] Set `NEXT_PUBLIC_SITE_URL` to your domain.
- [ ] Verify every product claim: features per solution, FAQ answers, service descriptions.
- [ ] Replace the sample portfolio, or keep it clearly labelled as sample.
- [ ] Have someone who reads Khmer natively review `messages/km.json`.
- [ ] Have the Privacy Policy and Terms reviewed. They are starting drafts, not legal advice.

## Updating content

| What | Where |
|---|---|
| Company name, contacts, socials, logo, map | `src/config/company.ts` |
| All visible text | `messages/en.json` and `messages/km.json` (keep keys identical) |
| Solutions and the features each one lists | `src/data/solutions.ts` (text: `solutions.items`, `features`) |
| Services, values, process, FAQ keys, portfolio, articles | `src/data/content.ts` |
| "Trusted by" client logos (hidden while empty) | `src/data/clients.ts`, images in `public/images/clients/` |
| Sample dashboard figures | `src/components/dashboard/dashboard-mock.tsx` |
| Colours and theme | `src/app/globals.css` |
| Navigation | `src/config/site.ts` |

The company name, tagline and slogan shown on pages also appear in the message files; change both if you rename.

**Add a solution:** add an entry to `src/data/solutions.ts`, then text under `solutions.items.<key>` in both message files. The page, menu, forms and sitemap update automatically.

**Real portfolio projects:** edit `projects` in `src/data/content.ts`, put images in `public/images/portfolio/`, then set `portfolioIsSample` to `false` and remove the `unoptimized` prop for raster images.

**Logo:** the files in `public/logos/` are your originals, unmodified. `src/app/icon.png`, `apple-icon.png` and `public/icons/` are padded, proportionally scaled copies of the mark.

## Form delivery

Both forms post to server routes (`/api/contact`, `/api/demo`). Credentials stay on the server. A submission succeeds if at least one channel accepts it.

**Telegram**
1. Message `@BotFather`, send `/newbot`, copy the token into `TELEGRAM_BOT_TOKEN`.
2. Add the bot to your team group (or message it yourself), then send any message.
3. Open `https://api.telegram.org/bot<TOKEN>/getUpdates` and copy `chat.id` into `TELEGRAM_CHAT_ID`.

**Email** (uses [Resend](https://resend.com)): verify your domain, then set `RESEND_API_KEY`, `NOTIFY_EMAIL_FROM` and `NOTIFY_EMAIL_TO` (comma-separated for several).

In `npm run dev` with neither configured, submissions are printed to the terminal and reported as successful.

**Spam protection:** hidden honeypot field, minimum fill time, same-origin check, size limit, server-side validation and a limit of 5 submissions per 10 minutes per IP. The limit is held in memory per server instance; for stricter limits use Vercel Firewall or a shared store.

**Google Maps:** the contact page uses the keyless embed, so no API key is needed.

## Deploy to Vercel

1. Push the project to a GitHub, GitLab or Bitbucket repository.
2. In Vercel choose **Add New → Project** and import it. Next.js is detected automatically.
3. Add the variables from `.env.example` under **Settings → Environment Variables**.
4. Deploy, add your domain under **Settings → Domains**, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

Or from the terminal: `npx vercel` for a preview and `npx vercel --prod` for production.

## Structure

```
src/
  app/[locale]/   pages (home, about, services, solutions, portfolio, insights, contact, request-demo, legal)
  app/api/        contact and demo routes
  components/     layout, sections, ui, forms, animations, dashboard
  config/ data/ hooks/ lib/ types/ i18n/
  proxy.ts        locale routing
messages/         en.json, km.json
public/           logos, icons, images
tests/
```
