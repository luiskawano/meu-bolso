import { supabase } from './supabase';

const CAMPOS = '*, categorias(nome)';

export function listTransactions(userId) {
  return supabase
    .from('transacoes')
    .select(CAMPOS)
    .eq('user_id', userId)
    .order('data', { ascending: false })
    .order('id', { ascending: false });
}

export function getTransaction(id, userId) {
  return supabase.from('transacoes').select(CAMPOS).eq('id', id).eq('user_id', userId).single();
}

export function createTransaction(values) {
  return supabase.from('transacoes').insert(values).select().single();
}

export function updateTransaction(id, userId, values) {
  return supabase
    .from('transacoes')
    .update(values)
    .eq('id', id)
    .eq('user_id', userId)
    .select()
    .single();
}

// sempre com o filtro de user_id, nunca apagar sem .eq()
export function deleteTransaction(id, userId) {
  return supabase.from('transacoes').delete().eq('id', id).eq('user_id', userId);
}
