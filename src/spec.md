# Specification

## Summary
**Goal:** Deliver a fitness app MVP where authenticated users can create workout routines, log workouts, and view recent history and basic progress stats.

**Planned changes:**
- Add Internet Identity sign-in/sign-out and scope all fitness data to the authenticated user (Principal), prompting sign-in when required.
- Implement backend stable data models for user profile basics, routines (with exercises), and workout logs (timestamped sessions with per-exercise sets).
- Expose backend canister CRUD/query methods for routines and logs, plus a summary method for simple progress aggregates with clear success/error results.
- Build responsive frontend screens: Dashboard, Routines, Log Workout, History, and Profile/Settings with English UI text.
- Implement Routines UI for creating/renaming/deleting routines and adding/editing/removing exercises, backed by backend APIs.
- Implement Log Workout UI to select a routine, enter sets (reps/weight or time), and save a session to the backend.
- Power Dashboard and History with React Query, including loading and error states, recent sessions, and backend-computed progress stats.
- Apply a consistent, non-blue/purple-default visual theme across the UI (colors, typography, spacing, component styling).
- Add and use generated static image assets (logo + hero/empty-state) stored under `frontend/public/assets/generated`.

**User-visible outcome:** Users can sign in with Internet Identity, manage their own workout routines, log workout sessions, and view a dashboard with recent workouts and simple progress stats plus a history list/detail view, all in a responsive, consistently themed UI with custom visuals.
