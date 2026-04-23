import { supabase } from '../../../lib/supabase';

export interface SignUpData {
email: string;
password: string;
username?: string;
}

export interface LoginData {
email: string;
password: string;
}

export const authService = {

// Signup
async signUp(data: SignUpData) {
    const { email, password, username } = data;

    const { data: result, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return result;
  },

  // Login
  async login(data: LoginData) {
    const { email, password } = data;

    const { data: result, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      });

    if (error) {
      throw new Error(error.message);
    }

    return result;
  },

  // Logout
  async logout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      throw new Error(error.message);
    }

    return true;
  },

  // Get current user
  async getCurrentUser() {
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      throw new Error(error.message);
    }

    return data.user;
  },

  // Get session
  async getSession() {
    const { data, error } = await supabase.auth.getSession();

    if (error) {
      throw new Error(error.message);
    }

    return data.session;
  },
};