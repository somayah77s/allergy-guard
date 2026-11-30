import { supabase } from '../lib/supabaseClient';

/**
 * Supabase Authentication Service
 * Wraps Email/Password Sign-In, Sign-Up, Google OAuth, and Session management.
 */
export const authService = {
  async signInWithEmail(email, password) {
    if (!supabase) {
      return {
        user: null,
        session: null,
        error: 'Supabase client is not configured (.env missing).',
      };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    return {
      user: data?.user || null,
      session: data?.session || null,
      error: error ? error.message : null,
    };
  },

  async signUpWithEmail({ fullName, email, password }) {
    if (!supabase) {
      return {
        user: null,
        session: null,
        error: 'Supabase client is not configured (.env missing).',
      };
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: {
          full_name: fullName.trim(),
        },
      },
    });

    return {
      user: data?.user || null,
      session: data?.session || null,
      error: error ? error.message : null,
    };
  },

  async signInWithGoogleOAuth() {
    if (!supabase) {
      return { error: 'Supabase client is not configured.' };
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    return { error: error ? error.message : null };
  },

  async getCurrentSession() {
    if (!supabase) return null;
    const { data } = await supabase.auth.getSession();
    return data?.session || null;
  },

  onAuthStateChange(callback) {
    if (!supabase) return () => {};
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      callback(event, session);
    });
    return () => data?.subscription?.unsubscribe();
  },

  async signOut() {
    if (!supabase) return;
    await supabase.auth.signOut();
  },
};
