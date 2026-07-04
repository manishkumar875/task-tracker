# Task Tracker (MERN)

## Structure
- `backend/` — Express + MongoDB REST API
- `frontend/` — React (Vite) UI

## Features
- Full CRUD on tasks (title, description, status, priority, due date)
- Form validation (required title, no empty updates)
- Filter by status/priority, sort by due date/priority/newest
- Toast notifications on create/update/delete
- Dynamic updates with no page refresh (SPA + fetch)
- Responsive layout
- Reusable components: TaskForm, TaskList, TaskItem, FilterBar, Toast
- Env-var based API URL (no hardcoded URLs)

## FAST DEPLOY (do this in order — ~15-20 min total)

### 1. MongoDB Atlas (2 min)
1. Go to https://www.mongodb.com/cloud/atlas/register — sign up free.
2. Create a free M0 cluster.
3. Database Access → add a user (username/password, remember it).
4. Network Access → Add IP → "Allow access from anywhere" (0.0.0.0/0).
5. Cluster → Connect → Drivers → copy the connection string. It looks like:
   `mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/taskdb?retryWrites=true&w=majority`
   Replace `<user>` and `<password>` with your actual credentials, and add `/taskdb` before the `?` if not already there.

### 2. Push to GitHub
```bash
cd task-tracker
git init
git add .
git commit -m "Task Tracker MERN app"
git branch -M main
git remote add origin https://github.com/<your-username>/task-tracker.git
git push -u origin main
```

### 3. Deploy Backend on Render (5 min)
1. https://render.com → sign in with GitHub.
2. New → Web Service → connect your repo.
3. Root Directory: `backend`
4. Build Command: `npm install`
5. Start Command: `npm start`
6. Add Environment Variable: `MONGO_URI` = your Atlas connection string.
7. Deploy. Copy the live URL (e.g. `https://task-tracker-backend.onrender.com`).

Note: Render free tier sleeps after inactivity — first request after idle can take ~30-50s to wake up. Mention this in your submission if the grader notices a slow first load.

### 4. Deploy Frontend on Vercel (5 min)
1. https://vercel.com → sign in with GitHub.
2. New Project → import your repo.
3. Root Directory: `frontend`
4. Framework Preset: Vite
5. Add Environment Variable: `VITE_API_URL` = your Render backend URL (no trailing slash).
6. Deploy. Copy the live URL.

### 5. Test end-to-end
Open your Vercel URL, add a task, refresh — confirm it persists (proves MongoDB is connected).

## Submission
- Deployed App Link: your Vercel URL
- GitHub Repo Link: your repo URL
