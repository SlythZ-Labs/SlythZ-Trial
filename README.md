# SlythZ Labs – Main Website

Vite + React + TypeScript + Tailwind (shadcn/ui), hosted on Firebase Hosting, with Firebase Auth (admin login) and Cloud Firestore (job postings, contact messages, applications, newsletter).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:8080 |
| `npm run build` | Production build into `dist/` (fails if the `VITE_FIREBASE_*` variables are missing) |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm test` | Vitest |

## Environment

Create `.env` (or set GitHub Actions secrets with the same names):

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_FIREBASE_MEASUREMENT_ID=
```

These are public web-app settings. **Never commit a service-account / Admin SDK key.**

## Admin access

The admin panel (`/admin`) is limited to an email allowlist, enforced in two places that must list the same emails:

1. `src/lib/admin.ts` → `ADMIN_EMAILS` (client-side guard)
2. `firestore.rules` → `isAdmin()` (the real enforcement)

Replace `REPLACE_WITH_ADMIN_EMAIL` in both, then deploy the rules:

```
firebase deploy --only firestore:rules
```

Create the admin user in Firebase Console → Authentication (email/password), and keep public sign-up disabled.

## Where form submissions go

| Form | Firestore collection |
| --- | --- |
| Contact | `contactMessages` |
| Job application (CV is a shared link) | `applications` |
| Footer newsletter | `subscribers` |

The public can only **create** these documents (validated by `firestore.rules`). Read and delete them in the admin panel (`/admin` → Messages / Applications / Subscribers) or the Firebase console.

## Deploying

Pushing to `main` builds and deploys Hosting through GitHub Actions. Firestore rules are **not** deployed by CI; run `firebase deploy --only firestore:rules` when `firestore.rules` changes.

## Company profile download

The homepage "Download Company Profile" button appears once `COMPANY_PROFILE_URL` in `src/components/home/CTASection.tsx` is set (for example `/slythz-company-profile.pdf` with the file in `public/`).
