# MessFit

A fitness tracker for hostel students to plan workouts by weekday and log mess meals in plain language.

**Domain:** Full Stack Development · **Area:** Health and wellness (non-clinical)

## Planned features

- **Accounts and roles:** student, coach and admin access with protected routes (JWT).
- **Weekly workout planner:** assign exercises to each day of the week (e.g. Monday chest, Wednesday legs).
- **Daily workout log:** open a day's planned exercises and record sets, reps and weights, with history and personal bests.
- **Meal manager:** plan and log daily meals from a mess menu maintained by admins.
- **AI meal parsing:** the Gemini API turns text like "2 rotis, dal and curd" into food items with estimated nutrition, which the student confirms before saving.
- **Progress dashboard:** weekly workouts, protein intake and streaks.

> MessFit gives general wellness information only. It is not medical advice. Only test data is used during development.

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | React (Vite) |
| Styling | Tailwind CSS |
| Backend | FastAPI (Python) |
| Database | PostgreSQL |
| Auth | JWT with role-based access |
| Deployment | Vercel (frontend), Render (backend + database) |

## Planned data model (draft)

- `users` (id, name, email, password_hash, role)
- `exercises` (id, name, muscle_group)
- `plan_days` (id, user_id, weekday 0–6, exercise_id, target_sets, target_reps)
- `workout_logs` (id, user_id, date, exercise_id, sets, reps, weight_kg)
- `meals` (id, user_id, date, description, items_json, protein_g, calories)

## Repository layout

```
messfit/
├── frontend/   # Static landing page (React + Tailwind app from Week 2)
├── backend/    # FastAPI app
└── README.md
```

## Setup — coming soon

Full setup steps arrive with the React app. For now, only the backend skeleton runs locally.

### Running the backend locally

```bash
cd backend
python -m venv .venv
source .venv/bin/activate      # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Then open http://127.0.0.1:8000/health.

## Status

Week 1: project brief, repo setup, landing page. Implementation starts in Week 2.
