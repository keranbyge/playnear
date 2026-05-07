# PlayNear

PlayNear is a modern full-stack Next.js 15 app for discovering nearby real-life sports and game sessions. Users can create games, join nearby sessions, chat with players, navigate to locations, save games, and manage their player profile.

## Tech Stack

- Next.js 15, React 19, TypeScript
- Tailwind CSS, Framer Motion, shadcn-style UI primitives
- Firebase Authentication, Firestore, Storage, Cloud Messaging
- React Hook Form, Zod, Zustand, Lucide React
- Google Maps or Mapbox-ready map layer

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in Firebase plus map credentials:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_FIREBASE_VAPID_KEY=
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=
```

Without credentials, PlayNear runs with sample data so the UI and flows are immediately testable.

## Firebase Collections

`users`

- `uid`, `name`, `email`, `profileImage`, `sports`, `skillLevel`, `bio`, `rating`, `latitude`, `longitude`

`games`

- `gameId`, `hostId`, `sport`, `date`, `time`, `latitude`, `longitude`, `playersNeeded`, `joinedPlayers`, `equipment`, `description`, `createdAt`

`messages`

- `gameId`, `senderId`, `text`, `timestamp`

## Main Routes

- `/` landing page
- `/auth`, `/auth/signup`, `/auth/forgot-password`
- `/onboarding`
- `/dashboard`
- `/create-game`
- `/games/g1`
- `/map`
- `/profile`
- `/admin`

## Notes

- Firestore subscriptions are implemented with local fallback data.
- Push notification helpers are ready for Firebase Cloud Messaging once a VAPID key exists.
- The map component uses a polished fallback visualization and is structured for Google Maps or Mapbox replacement.
