# Carl's Personal Hub

Carl Jones's personal hub: family, money, home, health, travel and the dog, plus links to his CV and his other hubs.
Live at https://personal-hub.carl-839.workers.dev/ . It deploys to Cloudflare Workers (static assets, no build step). Every push to `main` goes live.

- Site files live in `public/`. `wrangler.toml` serves that folder. Nothing outside `public/` goes live.
- Login: `worker.js` runs before every request (`run_worker_first`). Nothing in `public/` is served without a session cookie, which needs Carl's password (secret `HUB_PASSWORD`) and a 6-digit authenticator code (secret `TOTP_SECRET`). Sessions last 14 days, and changing either secret logs every device out. Login attempts are limited to 5 a minute per IP.
- Never weaken the gate: don't serve files outside the worker check, don't turn off `run_worker_first`, and don't put secrets in the repo. Test login changes with Node before pushing (see the TOTP RFC 6238 vectors).
- Private details are fine on the page because it sits behind the login.
- Only the files in PUBLIC_FILES (worker.js) skip the login: robots.txt, the web app manifest and the icons, so the hub can be added to a phone home screen. Never add anything private to that list. Also public on purpose: `chase.html` (Chase this, a reply reminder app Carl shares with other people), its manifest and icons. It holds no personal data and saves only in each visitor's own browser. Keep it that way: no hub data, no API calls.
- Backups: a cron (02:30 UTC) runs runBackup, which writes every item to R2 bucket `personal-hub-backups` as backup-YYYY-MM-DD.json and keeps 30 days. `/api/backup` downloads the same JSON when logged in.
- This is personal only. Nothing from the Duke's Head, Baseline or Lenne Lodge repos belongs here except links to their live sites.
- Plain, direct language. No em dashes.
- Look (8 Nov 2026): dark dashboard, amber accent (#f2a93b), Saira headings and Inter body, tokens in tools.css. Deliberately unlike the work hubs (no teal and copper). No money figures on the front page; money stays in Bills. hub.js adds the floating bottom menu to every page.


## Working with Carl, Claude and Muse

- One owner per job. Carl assigns each task to Claude or Muse, never both. If you are not the owner, stay read-only on this repo.
- Before starting, check the latest commits and open pull requests. If work overlaps or conflicts, stop and tell Carl. Do not silently pick a version.
- Work on a branch and open a pull request. Never push straight to the live branch. Threads merge their own tested PRs with no preview step. Stop and tell Carl only for a real problem.
- Small, targeted edits. One stage at a time. Do not rewrite working code to tidy it.
- This hub is separate from Carl's other hubs. Nothing copied in or out unless Carl says so explicitly.
- Database changes only as new dated migration files. Never edit a migration that has gone live. Threads run schema changes through the Supabase connection after the security check in this file. If the session refuses, give Carl the SQL once, in a code block, for the SQL Editor. Deleting data, payments and changes to who has admin always go to Carl.
- Before changing anything that touches live data, confirm a backup or restore point exists.
- After a merge, verify the live site updated and the key screens still load. Report what was checked.
- Handovers go in the pull request or a GitHub issue, not in chat memory. Keep this file short; put detail in `docs/` and read only the section the job needs.

## Tools and data
- Pages: `bills.html` (bills plus income, list `income`, with a left over figure per person), `renewals.html`, `dog.html` (hand-built), and `borrowing.html` (mortgage and cards, list `borrowing`), `freemasons.html` (lodge costs, Stream pot plan and meetings, lists `mason_profile` and `mason_meetings`), `home.html`, `health.html`, `travel.html`, `calendar.html`, `disputes.html` (built from section configs by `tool-engine.js`). All share `tools.css` and `hub.js`. `index.html` pulls due items from every list into Coming up.
- To add a tool: add its lists to COLLECTIONS in worker.js, write a page that calls `Hub.tool({sections, stats})`, link its tile in index.html, and add its due items to the Coming up loader.
- Data lives in D1 database `personal-hub` (binding `DB`, id in wrangler.toml), one table `items` (id, col, data JSON, created_at, updated_at). The worker creates it if missing.
- Lodge calendar: `/api/lodge-calendar` (logged in only) reads the Lenne Lodge .ics feed (https://lenne-lodge-tool.pages.dev/calendar, cached an hour) and returns its events. Calendar, Freemasons and the front page show them.
- API: `/api/<list>` GET/POST and `/api/<list>/<id>` PUT/DELETE, only with a valid session. Writes need the header `X-Hub: 1`. Lists are in COLLECTIONS in worker.js. A new list must be added to COLLECTIONS in worker.js.
- Test locally with `npx wrangler dev --local` and a `.dev.vars` file holding test secrets (never committed).

Live hubs it links to:
- Duke's Head toolkit: https://dukes-head-toolkit.chef-b23.workers.dev/
- Baseline Kitchen Toolkit admin: https://baseline-kitchen-toolkit.pages.dev/admin
- Lenne Lodge tool: https://lenne-lodge-tool.pages.dev/
- CV (Claude artifact): https://claude.ai/artifact/HieQXJwfcQME8kwsBZi7DS
