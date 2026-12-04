-- =====================================================================
-- Jardim Mon Dieu! — configuração do Supabase
-- Cole tudo isto em: Supabase → SQL Editor → New query → Run
-- =====================================================================

-- 1) Tabela de produtos
create table if not exists public.produtos (
  id          uuid primary key default gen_random_uuid(),
  nome        text not null,
  categoria   text not null default 'brincos'
              check (categoria in ('brincos', 'cabelo', 'colares', 'carnaval')),
  colecao     text not null default '',
  descricao   text not null default '',
  preco       numeric(10, 2),            -- vazio = "Consulte"
  cor         text not null default '#A3161F',
  imagem_url  text not null default '',
  imagem_path text not null default '',  -- caminho no Storage (para apagar a foto)
  ativo       boolean not null default true,
  ordem       integer not null default 0,
  criado_em   timestamptz not null default now()
);

alter table public.produtos enable row level security;

-- Visitantes do site: só leem produtos ativos
drop policy if exists "publico le ativos" on public.produtos;
create policy "publico le ativos" on public.produtos
  for select to anon using (ativo);

-- Quem fez login (a dona da loja): lê e edita tudo
drop policy if exists "admin le tudo" on public.produtos;
create policy "admin le tudo" on public.produtos
  for select to authenticated using (true);

drop policy if exists "admin cria" on public.produtos;
create policy "admin cria" on public.produtos
  for insert to authenticated with check (true);

drop policy if exists "admin edita" on public.produtos;
create policy "admin edita" on public.produtos
  for update to authenticated using (true) with check (true);

drop policy if exists "admin apaga" on public.produtos;
create policy "admin apaga" on public.produtos
  for delete to authenticated using (true);

-- 2) Pasta de fotos (Storage), com leitura pública
insert into storage.buckets (id, name, public)
values ('produtos', 'produtos', true)
on conflict (id) do update set public = true;

drop policy if exists "admin envia fotos" on storage.objects;
create policy "admin envia fotos" on storage.objects
  for insert to authenticated with check (bucket_id = 'produtos');

drop policy if exists "admin troca fotos" on storage.objects;
create policy "admin troca fotos" on storage.objects
  for update to authenticated using (bucket_id = 'produtos');

drop policy if exists "admin apaga fotos" on storage.objects;
create policy "admin apaga fotos" on storage.objects
  for delete to authenticated using (bucket_id = 'produtos');

-- 3) Produtos de exemplo (só entram se a tabela estiver vazia)
insert into public.produtos (nome, categoria, colecao, descricao, cor, ordem)
select * from (values
  ('Brinco Peixe Dourado com Flor Branca', 'brincos', 'Se Chegue!', 'Flor de tecido branca sobre peixinho dourado. Leve, alegre e cheio de movimento.', '#F4EFE6', 1),
  ('Brinco Peixe Dourado com Flor Carmim', 'brincos', 'Se Chegue!', 'O mesmo peixinho dourado, agora com uma flor vermelha intensa.', '#B3182A', 2),
  ('Flor de Cabelo Carmim com Franja', 'cabelo', 'Mademoiselles', 'Flor grande de pétalas vermelhas, miolo de pérolas e pingente de franja dourada.', '#A3161F', 3),
  ('Brinco Bolinha Vermelha', 'brincos', 'Amadas', 'Bolinha bordada em vermelho vivo para acompanhar a flor de cabelo.', '#C8202E', 4),
  ('Coroa de Rosas Eu Acho é Pouco', 'carnaval', 'Florindas', 'Coroa de rosas vermelhas para fazer bonito na folia.', '#B3182A', 5),
  ('Colar Flor Aurora', 'colares', 'Aurora', 'Flor de tecido em tons de amanhecer presa a uma corrente delicada.', '#E8784A', 6)
) as v(nome, categoria, colecao, descricao, cor, ordem)
where not exists (select 1 from public.produtos);
