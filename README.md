# CampusTeams

A working prototype of your app map: role selection → auth → role-based
dashboard → student flow (profile, browse, smart match, join requests) →
team leader flow (project management, manage requests, my team) →
notifications → logout — all on Firebase (Auth + Firestore).

Stack: **React + Vite + Tailwind CSS + Firebase (Auth, Firestore)**.
No backend server to write — Firebase *is* the backend, matching the node
in your diagram directly.

## 1. Create a Firebase project (5 min)

1. Go to https://console.firebase.google.com → **Add project** → give it
   any name → skip Google Analytics (not needed).
2. In the project, click **Build → Authentication → Get started** → enable
   the **Email/Password** sign-in provider.
3. Click **Build → Firestore Database → Create database** → start in
   **test mode** for now (we'll lock it down with `firestore.rules` below).
4. Click the gear icon → **Project settings** → scroll to "Your apps" →
   click the **</> (Web)** icon → register an app (no hosting needed) →
   copy the `firebaseConfig` object it gives you.

## 2. Configure the app

```bash
cd campus-teams
cp .env.example .env
```

Paste the values from your `firebaseConfig` into `.env`:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

## 3. Run it

```bash
npm install
npm run dev
```

Open the printed `localhost` URL. Register two accounts in two browser
tabs (or one normal + one incognito) — one as **Student**, one as **Team
Leader** — to see both sides of the flow talk to each other live.

## 4. Lock down Firestore (before you consider this "real")

Test mode leaves your database open to anyone. In the Firebase console,
go to **Firestore Database → Rules**, paste the contents of
`firestore.rules` from this repo, and click **Publish**.

**Heads-up on indexes:** a couple of queries here (e.g. "my
notifications, newest first") filter on one field and sort on another,
which Firestore needs a composite index for. If you see a
`FirebaseError: The query requires an index` in your browser console the
first time you view an empty collection, click the link inside that
error — it opens the Firebase console with the index pre-filled. Click
**Create** and it's live in under a minute.

## How it maps to your diagram

| Diagram node | Where it lives |
|---|---|
| Role Selection | `src/pages/RoleSelect.jsx` |
| Login / Register | `src/pages/Login.jsx`, `Register.jsx`, `src/context/AuthContext.jsx` |
| Dashboard (by role) | `src/pages/Dashboard.jsx` |
| Profile Management | `src/pages/Profile.jsx` |
| Browse Projects | `src/pages/BrowseProjects.jsx`, `ProjectDetails.jsx` |
| Smart Match Score | `src/lib/match.js` — % overlap between a student's skills and a project's required skills |
| Join Request (send / status) | `src/lib/firestore.js` (`sendJoinRequest`), `src/pages/MyRequests.jsx` |
| Project Management (CRUD) | `src/pages/ProjectManagement.jsx` |
| Manage Requests (accept/reject) | `src/pages/ManageRequests.jsx` |
| My Team | `src/pages/MyTeam.jsx` |
| Notifications | `src/components/NotificationBell.jsx` (bell in the navbar, live on every page) |
| Firebase Backend | `src/firebase.js` + `firestore.rules` |
| Logout | `src/components/Navbar.jsx` |

Firestore collections used: `users`, `projects`, `joinRequests`, `notifications`.

## What I'd extend first

Roughly in order of value-per-effort:

1. **Turn the Smart Match Score into a two-way score.** Right now it only
   scores "does the student have what the project needs." Add the
   inverse — how well the project matches the student's *interests* — and
   blend the two. This is the single highest-leverage change since it's
   the feature the diagram calls out by name.
2. **Cap and paginate `Browse Projects`.** It currently loads every
   project with one `onSnapshot` listener. Fine for a prototype/demo; add
   `limit()` + "load more" once you have more than ~50 projects.
3. **Add Cloud Functions for notification fan-out.** Right now
   notifications are written directly from the client when a request is
   sent/answered. That's fine solo, but a Cloud Function trigger
   (`onCreate` on `joinRequests`) is the more robust place for this once
   you add things like email digests.
4. **Team size limits & duplicate-request guarding.** Nothing currently
   stops a leader from accepting unlimited members or a student from
   spamming join requests — add a `maxMembers` field on projects and a
   Firestore rule or transaction to enforce it.
5. **Profile photos + richer profile fields** (year, major, portfolio
   link) via Firebase Storage — the "Profile Management" node has room to
   grow.
6. **Search/filter by interest, not just skill**, on Browse Projects —
   the data (`interests`) is already being collected, just not used yet.
7. **Deploy it.** `npm run build` then `firebase deploy` (via Firebase
   Hosting) gets you a live URL to share for user testing.
