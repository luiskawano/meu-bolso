-- estrutura usada pelo app. Rodar no SQL Editor do Supabase se for montar o banco do zero.

create table if not exists public.categorias (
  id bigint generated always as identity primary key,
  nome text not null,
  tipo text not null check (tipo in ('receita', 'despesa'))
);

create table if not exists public.transacoes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  descricao text not null,
  valor numeric(12, 2) not null check (valor > 0),
  tipo text not null check (tipo in ('receita', 'despesa')),
  categoria_id bigint references public.categorias (id) on delete set null,
  data date not null default current_date,
  observacao text,
  created_at timestamptz not null default now()
);

create index if not exists transacoes_user_data_idx on public.transacoes (user_id, data desc);

-- projetos novos do supabase não liberam as tabelas pra API sozinhos
grant usage on schema public to authenticated;
grant select on public.categorias to authenticated;
grant select, insert, update, delete on public.transacoes to authenticated;

alter table public.categorias enable row level security;
alter table public.transacoes enable row level security;

create policy "categorias visiveis para logados"
  on public.categorias for select
  to authenticated
  using (true);

create policy "usuario ve as proprias transacoes"
  on public.transacoes for select
  to authenticated
  using (auth.uid() = user_id);

create policy "usuario cria as proprias transacoes"
  on public.transacoes for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "usuario edita as proprias transacoes"
  on public.transacoes for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "usuario apaga as proprias transacoes"
  on public.transacoes for delete
  to authenticated
  using (auth.uid() = user_id);

insert into public.categorias (nome, tipo) values
  ('Salário', 'receita'),
  ('Freelance', 'receita'),
  ('Investimentos', 'receita'),
  ('Outros', 'receita'),
  ('Alimentação', 'despesa'),
  ('Moradia', 'despesa'),
  ('Transporte', 'despesa'),
  ('Saúde', 'despesa'),
  ('Lazer', 'despesa'),
  ('Educação', 'despesa'),
  ('Contas', 'despesa'),
  ('Outros', 'despesa');

-- fotos de perfil (bucket público, cada usuário só mexe na própria pasta)
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "avatar publico"
  on storage.objects for select
  using (bucket_id = 'avatars');

create policy "usuario envia o proprio avatar"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "usuario troca o proprio avatar"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
