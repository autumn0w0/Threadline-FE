# Threadline-FE

The Threadline web app: a mobile-first React app (Vite + React + TypeScript + Tailwind) for
the Threadline API in [Threadline-AI-Agent](https://github.com/autumn0w0/Threadline-AI-Agent).

## Screens

| Route | What it does | API |
| --- | --- | --- |
| `/closet` | Browse the closet, filter by category, colour, season | `GET /closet/items` |
| `/closet/add` | Photo upload (presigned S3 PUT), AI suggestion, review and save | `POST /closet/items/upload-url`, `/analyze`, `/closet/items` |
| `/closet/:id` | Edit or delete an item | `GET`/`PATCH`/`DELETE /closet/items/{id}` |
| `/outfits` | Outfit ideas from chips (occasion, formality, season, weather, style) and an optional message; like/dislike/save/wear/skip/swap feedback; "Why these outfits?" | `POST /outfits/recommend`, `/outfits/results/{id}/feedback`, `/explain` |
| `/match` | Photo of an item you found, outfits it fits, save it to the closet | `/match/*` |
| `/chat` | Chat with the stylist | `POST /chat` |
| `/me` | Switch the test user, edit style preferences | `GET`/`PUT /me/preferences` |

Auth is temporary: the app sends an `X-User-Id` header (default `demo_user`, changeable on `/me`).

## Run

Needs Node 20.19+ (or 22.12+) and the API running (see Threadline-AI-Agent's README; it serves
on `http://localhost:8000`).

```bash
npm install
cp .env.example .env        # VITE_API_URL=http://localhost:8000/api/v1
npm run dev                 # http://localhost:3001
```

Other scripts: `npm run build` (typecheck + production build into `dist/`), `npm run preview`
(serve the build on :3001), `npm run lint`, `npm run typecheck`.

## Ports and CORS

The app runs on **:3001** (Langfuse uses :3000). That origin is already allowed in two places:

- the API: `CORS_ALLOWED_ORIGINS` in the API's `.env` (default `http://localhost:3001`);
- the S3 bucket's CORS rule (`setup/s3/cors.json` in Threadline-AI-Agent), which the browser
  needs for photo uploads.

Serving the app from any other origin means adding it to both.
