# HealthMate Deployment (Render + Vercel)

Follow these steps to deploy backend to Render and frontend to Vercel.

## Prerequisites
- MongoDB Atlas URI
- Cloudinary account (CLOUDINARY_URL)
- Google Cloud project with Vertex AI enabled and a service account JSON key

## Backend (Render)
1. Push repo to GitHub.
2. In Render, create a new Web Service.
3. Select repo, set Root Directory to `backend`.
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Environment Variables (add):
   - `PORT` = 4000 (Render will set PORT; you can omit)
   - `CLIENT_ORIGIN` = your Vercel URL (e.g., https://healthmate.vercel.app)
   - `MONGO_URI` = your MongoDB Atlas URI
   - `JWT_SECRET` = long random string
   - `CLOUDINARY_URL` = cloudinary://<key>:<secret>@<cloud_name>
   - `GCP_PROJECT_ID` = your GCP project id
   - `GCP_LOCATION` = us-central1
   - `VERTEX_GEMINI_MODEL` = gemini-1.5-flash-002 (or pro)
   - `GOOGLE_APPLICATION_CREDENTIALS` = /opt/render/project/src/backend/service-account.json
   - `GEMINI_MOCK` = false
7. Add the service account JSON file:
   - In Render, go to your service Settings → Secrets File or use a private file.
   - Alternatively, commit the file is discouraged; instead, use Render's Secret Files (recommended). Name it `backend/service-account.json` so the path matches.
8. Deploy. Note the Render URL (e.g., https://healthmate-api.onrender.com).

## Frontend (Vercel)
1. In Vercel, import the same GitHub repo.
2. Set Root Directory to `frontend`.
3. Environment Variables:
   - `NEXT_PUBLIC_API_BASE` = your Render base URL (e.g., https://healthmate-api.onrender.com)
4. Build and deploy.

## Testing Production
- Open your Vercel URL → Login/Register → Dashboard.
- Upload a PDF/image report, see AI summary.
- Add vitals and see them listed.

## Notes
- If Vertex AI auth fails on Render, set `GEMINI_MOCK=true` to test flows.
- Make sure CORS on backend allows your Vercel origin (`CLIENT_ORIGIN`).
- Update `next.config.ts` if you use a different image host.
