# Lorekeeper

Lorekeeper helps fantasy writers organise their worlds. Users upload world maps, group locations into regions, and write lore for each location. All data is stored in a PostgreSQL database and accessed through an Express API, so each user's world is kept in their account.

## Project structure

| Folder                           | Contents                                           |
| -------------------------------- | -------------------------------------------------- |
| `src/app/`                       | Expo Router screens                                |
| `src/components/`, `src/styles/` | Shared components and styles                       |
| `src/context/session.tsx`        | Session context: shares the logged-in user and JWT |
| `backend/src/server.js`          | Express server                                     |
| `backend/src/routes/`            | API routes: `auth`, `regions`, `locations`, `maps` |
| `backend/src/middleware/auth.js` | JWT verification middleware                        |
| `backend/prisma/`                | Prisma schema and migrations                       |

## Requirements

- Node.js 20 or later
- A PostgreSQL database (this project uses Supabase)
- A Supabase Storage bucket named `world-maps` (private), used for uploaded map images
- Expo Go on an Android phone, or an Android emulator

## Setup

### 1. Install dependencies

```sh
npm install
cd backend
npm install
```

### 2. Configure environment variables

**Backend:** copy `backend/.env.example` to `backend/.env` and fill in:

| Variable              | Description                                                              |
| --------------------- | ------------------------------------------------------------------------ |
| `PORT`                | Port for the API, e.g. `3000`                                            |
| `DATABASE_URL`        | PostgreSQL connection string (Supabase → Project Settings → Database)    |
| `JWT_SECRET`          | Any long random string used to sign tokens                               |
| `SUPABASE_URL`        | Supabase project URL                                                     |
| `SUPABASE_SECRET_KEY` | Supabase secret (service role) key, used only by the backend for Storage |

**Mobile app:** copy `.env.example` in the project root to `.env.local` and set:

| Variable              | Description                                                      |
| --------------------- | ---------------------------------------------------------------- |
| `EXPO_PUBLIC_API_URL` | Address of the Express API, without a trailing slash (see below) |

#### Choosing the API address

- **Physical phone (Expo Go):** use your computer's local network IP, e.g. `http://192.168.1.20:3000`. Find it with `ipconfig` (Windows) or `ifconfig` (macOS/Linux). The phone and computer must be on the same Wi-Fi network.
- **Android emulator:** use `http://10.0.2.2:3000` (the emulator's address for the host computer).

After changing `.env.local`, restart Expo with `npx expo start -c` so the new value is loaded.

### 3. Prepare the database and generate the Prisma Client

From the `backend` folder:

```sh
npx prisma migrate deploy --config prisma7.config.ts
npx prisma generate --config prisma7.config.ts
```

`migrate deploy` creates the tables from the migrations in `backend/prisma/migrations`. `generate` creates the Prisma Client in `backend/generated/` (this folder is not committed).

### 4. Start the backend

From the `backend` folder:

```sh
npm run dev
```

The terminal shows `Server is running`. To check it, open `http://localhost:3000/health`. It should return `{"status":"OK"}`.

### 5. Start the Expo app

From the project root:

```sh
npx expo start
```

Scan the QR code with Expo Go, or press `a` to open the Android emulator.

## Creating test accounts

1. On the welcome screen, choose **Register**.
2. Enter an email address and a password of at least 8 characters.
3. Log in with the same details.

To test permissions, register a second account with a different email. Each account only sees and changes its own maps, regions, and locations.

## Testing environment

<!-- TODO: confirm -->

Tested with Expo Go on an Android phone and an Android emulator, with the backend running locally on Windows.

## Implemented features

- **Accounts:** registration and login backed by the database. Passwords are hashed with bcrypt. Login returns a JWT, which is stored with `expo-secure-store` so the session survives an app restart. Logout clears the token and session.
- **Session context:** `SessionContext` shares the logged-in user and token with every screen that calls the API.
- **World maps:** upload images from the gallery, view them fullscreen and drag to explore, and delete them after confirming. Images are stored in Supabase Storage and shown through signed URLs.
- **Regions:** create, rename, delete (which also deletes the region's locations), and search by name.
- **Locations:** create inside a region, rename, delete, and search by name within a region.
- **Lore:** write, edit, and save lore for each location.
- **Feedback:** validation and server error messages, loading states, empty-collection hints, no-result messages for searches, and confirmation before deleting.
- **Backend validation:** request bodies and IDs are validated with Zod. Duplicate emails return `409`, missing records return `404`, and invalid or missing tokens return `401`.
- **Permissions:** every query includes the logged-in user's ID, so changing an ID in a request cannot reach another user's records. Such requests return `404`.

## API endpoints

All protected endpoints require the header `Authorization: Bearer <token>`.

| Method | Path                          | Auth | Description                                                                |
| ------ | ----------------------------- | ---- | -------------------------------------------------------------------------- |
| GET    | `/health`                     | No   | Server health check                                                        |
| POST   | `/auth/register`              | No   | Create an account (`email`, `password`)                                    |
| POST   | `/auth/login`                 | No   | Log in and receive a JWT (`email`, `password`)                             |
| GET    | `/auth/me`                    | Yes  | Get the logged-in user                                                     |
| GET    | `/regions`                    | Yes  | List the user's regions                                                    |
| POST   | `/regions`                    | Yes  | Create a region (`name`)                                                   |
| PATCH  | `/regions/:id`                | Yes  | Rename a region (`name`)                                                   |
| DELETE | `/regions/:id`                | Yes  | Delete a region and its locations                                          |
| GET    | `/locations/region/:regionId` | Yes  | List a region's locations                                                  |
| GET    | `/locations/:id`              | Yes  | Get one location, including its lore                                       |
| POST   | `/locations`                  | Yes  | Create a location (`name`, `regionId`)                                     |
| PATCH  | `/locations/:id`              | Yes  | Rename a location (`name`)                                                 |
| PATCH  | `/locations/:id/lore`         | Yes  | Update a location's lore (`lore`)                                          |
| DELETE | `/locations/:id`              | Yes  | Delete a location                                                          |
| GET    | `/maps`                       | Yes  | List the user's maps with signed image URLs                                |
| POST   | `/maps`                       | Yes  | Upload a map (multipart form, field `image`: JPEG, PNG or WebP, max 10 MB) |
| DELETE | `/maps/:id`                   | Yes  | Delete a map and its stored image                                          |

## Database relationships

```mermaid
erDiagram
    User ||--o{ Region : owns
    User ||--o{ WorldMap : owns
    Region ||--o{ Location : contains

    User {
        String id PK
        String email UK
        String passwordHash
        DateTime createdAt
    }
    Region {
        String id PK
        String name
        DateTime createdAt
        String userId FK
    }
    Location {
        String id PK
        String name
        String lore "optional"
        DateTime createdAt
        String regionId FK
    }
    WorldMap {
        String id PK
        String imagePath
        Int width
        Int height
        DateTime createdAt
        String userId FK
    }
```

- A user has many regions and many world maps.
- A region has many locations. Deleting a region deletes its locations (`onDelete: Cascade`).
- Locations belong to a user through their region.

## Screen flow

```mermaid
flowchart TD
    Welcome[Welcome] --> Register
    Welcome --> Login
    Register -->|account created| Login
    Login -->|success| Home[World Overview]
    Home --> Map[World Map]
    Home --> Storage[Locations: region list]
    Map --> Storage
    Storage --> Region[Region folder: location list]
    Region --> Details[Location details: lore]
    Home -->|Log out| Welcome
```

## Known limitations

- Map image links are signed for one hour. If a map screen stays open longer than that, reopen it to load fresh links.
- An upload over 10 MB is rejected by the backend with a non-JSON error, so the app shows a general error message instead of a specific one.
- Records are private to each account. There is no sharing between users.
- The backend runs locally and is not deployed.

## Screenshots

Screenshots of the main screens: <!-- TODO: add Google Drive link -->

## AI use statement

### Project 1

- The UI was done by the Codex, very minimal interference from me in editing the code (a few lines), but I did guide it into what I wanted.
- The AI assisted in teaching me how to use imports that we didn't cover in class, or parts that I could not recall.
- I used Codex to adapt features I had already implemented on one screen for use on another, such as location search. Codex also helped implement the shared Back button navigation and Zod validation for region and location names.
- Codex helped draft parts of this read me.

### Project 2

- Codex helped and guided me in installing the dependencies that I used.
- Codex helped me set up the database, connecting it to my project.
- I used Codex to organize my workflow, and run tests on the program as well as testing them myself using Expo Go
- Codex helped guide me in implementing code I had difficulties with, but never implemented the code itself besides some copy pastes of previously written code.

- Claude wrote most of this README, which I reviewed and edited.
- Claude helped explaining, reviewing and testing my code. It's guidance was detailed, giving me step by step instructions, finding bugs.
- Claude added a comment by my request, that was the only time it wrote a code in the files.
- Claude created the .env.example file
