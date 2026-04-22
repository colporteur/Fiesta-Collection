# Setup Guide

Plan on 30–45 minutes the first time. You'll be doing things in four places:
GitHub, Supabase, your local machine (briefly), and the GitHub Pages site.

Copy/paste the commands and SQL exactly. When something says *Dashboard*,
that's a click in a web UI.

---

## 0. Prerequisites

- A GitHub account.
- Node.js 20+ installed locally (only needed for the first local test run).
- Free Supabase account: <https://supabase.com> → sign up.

---

## 1. Put the code on GitHub

1. Create a new **private** repository on GitHub called `fiestaware-tracker`
   (the name matters — it's in the site URL).
2. From this folder, push the code:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-github-username>/fiestaware-tracker.git
   git push -u origin main
   ```

---

## 2. Create the Supabase project

1. Dashboard → **New project**. Name it `fiestaware`, pick any region near you,
   set a strong database password (save it in a password manager).
2. Wait ~2 minutes for provisioning.
3. Dashboard → **Project Settings → API**. You'll need:
   - `Project URL` (looks like `https://abcdxxxx.supabase.co`)
   - `anon public` key
   Keep this tab open — you'll paste these shortly.

### 2a. Run the schema

1. Dashboard → **SQL Editor → New query**.
2. Open `supabase/schema.sql` from this repo, copy all of it, paste into the
   editor, click **Run**. Should say "Success. No rows returned."
3. New query. Open `supabase/storage.sql`, paste, **Run**. Same "Success".

### 2b. Create the two user accounts

1. Dashboard → **Authentication → Users → Add user → Create new user**.
2. Create one for you, one for your wife. Set a password each (or use magic
   links — the app supports both). Leave "Auto confirm" ON so they can log in
   immediately.
3. Dashboard → **Authentication → Providers → Email**. Make sure Email is
   enabled. You can disable "Confirm email" if you want skip the confirmation
   step for these two trusted accounts.

### 2c. Verify the storage bucket

Dashboard → **Storage**. You should see a bucket called `photos` (it was
created by `storage.sql`). It should be *private* — not public.

---

## 3. Test it locally

```bash
cp .env.example .env
```

Open `.env` and paste in the two values you copied in step 2:

```
VITE_SUPABASE_URL=https://abcdxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGc...
VITE_BASE_PATH=/
```

(Use `VITE_BASE_PATH=/` for local dev. You'll change it for production in
the next step.)

Then:

```bash
npm install
npm run dev
```

Open <http://localhost:5173>. Log in with one of the two Supabase accounts.
Add a test piece with a photo. Confirm you can see it, edit it, delete it.
If that works, you're ready to deploy.

---

## 4. Deploy to GitHub Pages

### 4a. Add the secrets

1. GitHub → your repo → **Settings → Secrets and variables → Actions →
   New repository secret**.
2. Add two **secrets**:
   - `VITE_SUPABASE_URL` → paste the project URL
   - `VITE_SUPABASE_ANON_KEY` → paste the anon public key
3. Add one **variable** (the tab next to "Secrets"):
   - `VITE_BASE_PATH` → `/fiestaware-tracker/` (match your repo name, with
     leading and trailing slashes)

### 4b. Enable Pages

1. Repo → **Settings → Pages → Build and deployment → Source** → choose
   **GitHub Actions**. (Not "Deploy from a branch".)
2. Push any commit to `main` (or re-run the workflow via Actions tab). The
   `.github/workflows/deploy.yml` workflow will build and publish.
3. After ~1–2 minutes, your site is live at:
   `https://<your-github-username>.github.io/fiestaware-tracker/`

### 4c. Install it on your phones

- **iPhone**: open the site in **Safari** (not Chrome). Tap the share icon →
  *Add to Home Screen*.
- **Android**: open the site in **Chrome**. Tap the `⋮` menu → *Install app*
  (or *Add to Home Screen*).

Open the installed icon. Sign in once. You're done.

---

## 5. (Phase 2) Claude photo autofill

Leave this off until Phase 1 is comfortable. When you're ready:

```bash
# Install the Supabase CLI once:
npm install -g supabase

# From this repo folder:
supabase login
supabase link --project-ref <your-project-ref>    # the xxxx in xxxx.supabase.co

# Set your Anthropic key as a server-side secret (NEVER in .env):
supabase secrets set ANTHROPIC_API_KEY=sk-ant-...

# Deploy the function:
supabase functions deploy claude-vision
```

The function in `supabase/functions/claude-vision/index.ts` accepts an image
and returns structured suggestions. In Phase 2 I'll wire the Add Piece form
to call it via `supabase.functions.invoke('claude-vision', ...)`. Your key
stays on Supabase's servers; the browser only gets suggestion JSON back.

---

## Troubleshooting

**"Setup needed" screen on the deployed site**
→ The build didn't pick up your secrets. Double-check the secret names are
exactly `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, then re-run the
Actions workflow.

**404 on refresh of a deep link (e.g. `/piece/<id>`)**
→ The workflow copies `index.html` → `404.html` to work around GitHub Pages'
lack of SPA fallback. If you ever see 404s, make sure that step ran.

**Photos upload but don't display**
→ Storage bucket policies didn't apply. Re-run `supabase/storage.sql` in the
SQL editor. The bucket must be **private** and the four policies must exist.

**"Row-level security" errors when saving**
→ Re-run `supabase/schema.sql`. The RLS policies at the bottom must be
present, otherwise every insert/select gets blocked.

**Magic link email never arrives**
→ Dashboard → Authentication → URL Configuration → add your GitHub Pages URL
(`https://<user>.github.io/fiestaware-tracker/`) to *Site URL* and to
*Redirect URLs*. Supabase will only send auth emails to URLs it trusts.

**You want to give a guest (appraiser) read-only access**
→ Out of scope for Phase 1 (we chose the simpler two-user shared model).
Options for later: create a third Supabase user and add an `is_viewer`
flag with separate RLS, or export a CSV and hand that over.
