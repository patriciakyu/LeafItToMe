# Leaf It To Me — landing page

Waitlist landing page for Leaf It To Me, an AI-powered plant health app. Built with Next.js 14 (App Router) and TypeScript, no CSS framework — hand-written CSS in `app/globals.css`.

Every signup emails **work.patkyu@gmail.com** with the subscriber's address, via the `/api/signup` route and [Resend](https://resend.com).

## Set up email notifications (do this before deploying)

1. Go to [resend.com](https://resend.com) and sign up free (100 emails/day, no card required).
2. Create an API key at [resend.com/api-keys](https://resend.com/api-keys).
3. **Local dev**: copy `.env.local.example` to `.env.local` and paste your key in:
   ```
   RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
4. **On Vercel** (or wherever you deploy): add `RESEND_API_KEY` as an environment variable in your project settings, same value.

That's it, no code changes needed. Every form submission on the live site will land in work.patkyu@gmail.com.

Note: the sending address is `onboarding@resend.dev`, Resend's shared test domain, fine for this notification use case. If you later want to send email *from your own domain* (e.g. hello@leafittome.app), verify a domain in the Resend dashboard and swap the `from` field in `app/api/signup/route.ts`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

Easiest path is [Vercel](https://vercel.com/new): import this repo, add the `RESEND_API_KEY` environment variable, deploy, it detects Next.js automatically.

You can also build and self-host:

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx           root layout, fonts, metadata
  page.tsx              the landing page itself
  globals.css            all styles
  api/signup/route.ts    server route that emails you on each signup
.env.local.example       template for your Resend API key
public/                  static assets (empty for now)
```
