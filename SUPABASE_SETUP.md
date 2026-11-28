# Supabase Cloud Database Setup Guide (Allergy Guard — Phase 3 Bonus)

1. Go to https://supabase.com and create a free account / new project (e.g., `allergy-guard`).
2. Once the project is ready, open **SQL Editor** from the left sidebar, click **New query**, paste the contents of `supabase/schema.sql`, and click **Run**.
   * This creates three PostgreSQL tables: `user_profiles`, `scan_history`, and `friction_logs`.
3. Open **Project Settings -> Data API** (or **API**):
   * Copy the **Project URL** (`https://xxxx.supabase.co`).
   * Copy the **anon / public** API key.
4. In `allergy-guard/`, copy `.env.example` to `.env` and fill in your values:
   ```env
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
5. Restart `npm.cmd run dev` (or add the same two variables in Vercel / Netlify **Environment Variables** before deploying).
6. Open the **Friction Log / Debug** button in the app to see `Supabase PostgreSQL: Connected` and test live synchronization!
