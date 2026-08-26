# Be Boundless — self-hosted version

This is the same calendar app you had on claude.ai, restructured to run on your
own domain with no Claude branding. It uses **Firebase (Firestore)** as the
database instead of Claude's built-in storage, so admin edits still show up
live for everyone — no code changes needed to add tasks, news, or phrases.

You do **not** need to know how to code to get this live. Follow the steps
below in order. It takes about 20–30 minutes the first time.

---

## Part 1 — Create your free Firebase database (~10 min)

1. Go to https://console.firebase.google.com and sign in with a Google account.
2. Click **Add project**. Name it anything (e.g. "be-boundless"). You can
   disable Google Analytics when asked — not needed.
3. Once the project loads, click the **web icon (`</>`)** on the project
   overview page to add a web app. Give it any nickname and click **Register app**.
4. Firebase will show you a code block that looks like this:
   ```js
   const firebaseConfig = {
     apiKey: "AIza...",
     authDomain: "be-boundless-xxxxx.firebaseapp.com",
     projectId: "be-boundless-xxxxx",
     ...
   };
   ```
   Copy those values into `src/firebase.js` in this project, replacing the
   `PASTE_YOUR_...` placeholders. This is safe to keep in the code — it's not
   a secret key, it just identifies your project.
5. In the left sidebar, click **Build → Firestore Database → Create database**.
   Choose **Start in production mode**, pick any region close to you, click
   **Enable**.
6. Click the **Rules** tab at the top of the Firestore page. Delete what's
   there and paste in the contents of `firestore.rules` from this project,
   then click **Publish**. (This limits access to just this app's data.)

That's it for Firebase — your database is ready and empty, waiting for the
app to start writing to it.

---

## Part 2 — Put this project on GitHub (~5 min)

Vercel deploys from a GitHub repository, so the project needs to live there.

1. Go to https://github.com and sign in (or create a free account).
2. Click **New repository**. Name it `be-boundless`, keep it Private or
   Public (your choice), click **Create repository**.
3. On the next page, use the **"uploading an existing file"** link, and drag
   the entire contents of this project folder in (everything inside
   `be-boundless-selfhost`, not the folder itself). Commit the changes.

*(If you're comfortable with git/terminal, the usual `git init`, `git add .`,
`git commit`, `git remote add`, `git push` works too — this just describes
the no-terminal path.)*

---

## Part 3 — Deploy on Vercel (~5 min)

1. Go to https://vercel.com and sign up — choose **"Continue with GitHub"**
   so it's connected automatically. Free plan is plenty for this.
2. Click **Add New → Project**.
3. Find and select the `be-boundless` repository you just created, click **Import**.
4. Vercel will auto-detect it as a Vite project. Leave all settings as
   default and click **Deploy**.
5. After a minute or two, you'll get a live URL like
   `be-boundless.vercel.app`. That's your permanent link — no Claude branding,
   nothing above your app.

To use your own domain (e.g. `calendar.yourchurch.org`) instead of the
`vercel.app` one: in the Vercel project, go to **Settings → Domains**, add
your domain, and follow the DNS instructions it gives you.

---

## Part 4 — Test it

1. Open your new live URL.
2. Tap **Admin**, enter the passcode (`boundless2026` unless you've changed
   it — search for `ADMIN_PASSCODE` in `src/App.jsx` to change it).
3. Add a test task, a news item, and a phrase.
4. Open the same URL on a different device (or ask someone else to). Confirm
   they see your test content without refreshing anything unusual — it
   should just appear live.
5. Once confirmed, delete your test entries and add your real content.

---

## Making future changes

Since this is now outside Claude, any further design/feature changes need to
be made in the code directly (`src/App.jsx`) and re-deployed. You have two
options:

- **Paste `src/App.jsx` back into a Claude conversation** and ask for
  changes there, then copy the updated code back into this project and
  push it to GitHub (Vercel redeploys automatically on every push).
- **Use Claude Code** (Anthropic's coding tool) directly on this project
  folder, which can edit and push changes for you more directly.

Either way, your Firestore data is completely separate from the code, so
redeploying new code never touches your existing tasks, news, or phrases.

---

## A note on security

The admin passcode in this app is a simple front-end check, not real
authentication. The Firestore rules included here allow anyone to read
*and write* the database directly (see `firestore.rules` for why). This is
fine for a low-stakes community calendar, but know that a technically
determined person could bypass the passcode by writing to Firestore
directly. If that risk matters for your use case, real user authentication
(Firebase Auth) would need to be added — worth a follow-up conversation if so.
