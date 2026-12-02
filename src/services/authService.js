import { supabase } from './supabase';

export function signUp(email, password, name = '') {
  return supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: { data: { name: name.trim() } },
  });
}

export function signIn(email, password) {
  return supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });
}

export function signOut() {
  return supabase.auth.signOut();
}

export function resetPassword(email) {
  return supabase.auth.resetPasswordForEmail(email.trim().toLowerCase());
}

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();
  return { user: data?.user ?? null, error };
}

export function updateName(name) {
  return supabase.auth.updateUser({ data: { name: name.trim() } });
}

export function updatePassword(password) {
  return supabase.auth.updateUser({ password });
}
