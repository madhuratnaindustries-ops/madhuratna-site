# Admin Panel Setup (Firebase)

The admin panel at `/admin` is backed by Firebase (Authentication + Firestore).
Follow these steps once to wire it up.

## 1. Create a Firebase project

1. Go to https://console.firebase.google.com and click **Add project**.
2. Give it a name (e.g. `madhu-ratna-industries`) and finish the wizard
   (Google Analytics is optional — you can skip it).

## 2. Register a Web App

1. In the project overview, click the **`</>`** (web) icon to add a web app.
2. Give it a nickname (e.g. "Website") — you don't need Firebase Hosting.
3. Firebase will show a `firebaseConfig` object. Copy the values into a new
   `.env.local` file in this project (copy `.env.local.example` and fill it
   in):

   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   ```

4. Restart `npm run dev` after saving `.env.local` so Next.js picks up the
   new environment variables.

## 3. Enable Email/Password sign-in

1. In the Firebase console, go to **Build → Authentication → Get started**.
2. Under **Sign-in method**, enable **Email/Password**.
3. Go to the **Users** tab and click **Add user** — enter the email and
   password you (the admin) want to log in with at `/admin`. There's no
   public sign-up page, so this is the only way to create an admin login.
   You can add more admin users the same way later.

## 4. Enable Firestore

1. Go to **Build → Firestore Database → Create database**.
2. Choose a location close to your users, and start in **production mode**
   (the security rules below will handle access control).

## 5. Deploy the security rules

The rules live in `firestore.rules` at the repo root. They allow:
- anyone to **read** projects (so the public site can display them),
- only **signed-in** users to create/edit/delete projects and images,
- anyone to **submit** a quotation request (the contact form), but only
  signed-in users to read or delete the list of submissions.

Easiest way to deploy them — paste the contents of `firestore.rules` into
**Firestore Database → Rules** in the console and click **Publish**.

(Alternatively, if you have the Firebase CLI: `firebase deploy --only firestore:rules`,
after `firebase init` and selecting this project.)

## 6. Enable quotation email notifications (optional but recommended)

Whenever someone submits the contact form, the site can email your team
immediately in addition to saving it in `/admin/quotations`. This uses
[Resend](https://resend.com) — a transactional email API.

1. Go to https://resend.com and sign up **using the same address you want
   notifications sent to** (`maduratnaindustries@gmail.com`). Signing up
   with that address lets you send to it immediately without verifying a
   custom domain first.
2. In the Resend dashboard, go to **API Keys → Create API Key**. Give it
   any name (e.g. "Website") and copy the key (starts with `re_`).
3. Add it to `.env.local`:

   ```
   RESEND_API_KEY=re_...
   ```

4. Restart `npm run dev`. Submit the contact form once to test — you
   should get an email within a few seconds, and can reply to it directly
   (it's set up so Reply goes straight to the customer's email address).

The recipient address is whatever **Email Address** is set in
`/admin/settings` — change it there any time and notifications follow.

If you skip this step, the contact form still works and quotation requests
still show up in `/admin/quotations` — you just won't get an email alert.

## 7. Log in

1. Run the app (`npm run dev`) and visit `/admin`.
2. Sign in with the email/password you created in step 3.
3. If this is a brand-new project with no data yet, the Projects screen
   will offer an **"Import Demo Projects"** button that pulls in the 3
   sample projects that used to be hardcoded on the site, so you have a
   starting point to edit instead of starting from a blank slate.

## Notes on how images are stored

Gallery/cover photos are compressed in the browser and stored directly as
Firestore documents (no Firebase Storage / billing plan required). Each
photo is its own document in a `projects/{id}/images` subcollection, capped
to roughly 700KB after compression, so this comfortably stays within
Firestore's free tier for a modest number of projects and photos. If you
later want full-resolution, uncompressed originals, that would require
switching to Firebase Storage (Blaze plan) — ask if you want that upgrade.
