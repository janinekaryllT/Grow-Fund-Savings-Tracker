# Grow Fund 🌱

Grow Fund is a savings and budget tracker that helps you save for the things that matter and see where your money goes. Set a goal and save towards it on a schedule, then plan a budget and record your expenses to know what's left to spend. Each goal is shown as a plant that grows into a tree as you save.

**Live app:** https://grow-fund-savings.vercel.app

## Features

- **Savings goals:** set a target amount, a currency, a priority and how often you save. A target date is optional.
- **Saving reminders:** the app shows when a saving is coming up in the next 3 days. When it's due, you confirm or skip it.
- **Goal history:** add extra savings, record withdrawals, and edit or delete past entries.
- **Budgets:** set an amount for a range of dates and see what's left to spend.
- **Expenses:** record what you spend and sort it into your own categories.
- **Private accounts:** each person sees only their own data. Forgotten passwords can be reset by email.

## Built with

| Part | Tools |
|---|---|
| Frontend | React 19, Vite, Tailwind CSS, daisyUI, React Router, TanStack Query |
| Backend | Python 3.14, Django 6, Django REST Framework, Simple JWT |
| Database | SQLite on your computer, PostgreSQL (Neon) online |
| Tests | Vitest, React Testing Library, Django test runner |
| Hosting | Vercel |

## Project structure

```
backend/
  core/                 accounts, login and password reset
  savings_app/          goals, categories, expenses and budgets
  grow_fund_backend/    Django settings and main URLs
frontend/
  src/
    api/                requests to the backend
    components/         forms, lists and cards
    contexts/           login state and notifications
    hooks/              loading and saving data
    layouts/            shared page layout
    pages/              one file per page
    utils/              date and currency helpers
```

## Deployment

The app runs as two Vercel projects from this repository, one with `frontend` as its root folder and one with `backend`. Every push to `main` deploys both.

Set these environment variables in Vercel:

| Project | Variable | Purpose |
|---|---|---|
| Frontend | `VITE_API_URL` | Backend address, ending in `/api/v1` |
| Backend | `DJANGO_SECRET_KEY` | A long random key, different from the local one |
| Backend | `DJANGO_DEBUG` | `False` |
| Backend | `DATABASE_URL` | PostgreSQL connection string |
| Backend | `ALLOWED_HOSTS` | Backend address without `https://` |
| Backend | `CORS_ALLOWED_ORIGINS` | Frontend address with `https://` |
| Backend | `FRONTEND_URL` | Frontend address, used in password reset links |
| Backend | `EMAIL_HOST_USER` | Gmail address that sends the reset emails |
| Backend | `EMAIL_HOST_PASSWORD` | App password for that Gmail address |

Deploying doesn't update the database. When a model changes, run `python manage.py migrate` with `DATABASE_URL` set to the online database.
