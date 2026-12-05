-- =====================================================================
-- schema.sql — Sistema de Organização de Festas e Convidados
-- Cole TUDO no SQL Editor do Supabase e clique em "Run".
-- Ordem: tabelas -> índices -> funções/triggers -> RLS (segurança).
-- =====================================================================

-- (Opcional) Para recomeçar do zero, descomente as linhas abaixo e rode ANTES.
-- ATENÇÃO: isso apaga todos os dados.
-- drop table if exists despesas_eventos, convidados, eventos, categorias_despesas, perfis cascade;
-- drop function if exists public.is_admin() cascade;
-- drop function if exists public.handle_new_user() cascade;

-- ---------------------------------------------------------------------
-- 1. TABELAS
-- ---------------------------------------------------------------------

-- perfis: dados extras de cada usuário (o login em si fica em auth.users)
create table public.perfis (
  id_perfil  bigint generated always as identity primary key,
  user_id    uuid not null unique references auth.users (id) on delete cascade,
  nome       text not null,
  perfil     text not null default 'usuario' check (perfil in ('admin', 'usuario')),
  created_at timestamptz not null default now()
);

create table public.eventos (
  id_evento   bigint generated always as identity primary key,
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  nome        text not null,
  data_evento date not null,
  local       text,
  capacidade  int not null check (capacidade > 0),
  status      text not null default 'planejado'
              check (status in ('planejado', 'confirmado', 'realizado', 'cancelado')),
  created_at  timestamptz not null default now()
);

create table public.convidados (
  id_convidado bigint generated always as identity primary key,
  id_evento    bigint not null references public.eventos (id_evento) on delete cascade,
  nome         text not null,
  email        text,
  confirmado   boolean not null default false
);

create table public.categorias_despesas (
  id_categoria_despesa bigint generated always as identity primary key,
  nome      text not null unique,
  descricao text,
  ativo     boolean not null default true
);

create table public.despesas_eventos (
  id_despesa_evento    bigint generated always as identity primary key,
  id_evento            bigint not null references public.eventos (id_evento) on delete cascade,
  id_categoria_despesa bigint not null
                       references public.categorias_despesas (id_categoria_despesa) on delete restrict,
  descricao    text not null,
  valor        numeric(10,2) not null check (valor >= 0),
  data_despesa date not null default current_date
);

-- ---------------------------------------------------------------------
-- 2. ÍNDICES nas chaves estrangeiras (deixam as consultas rápidas)
-- ---------------------------------------------------------------------
create index idx_eventos_user_id          on public.eventos (user_id);
create index idx_convidados_id_evento     on public.convidados (id_evento);
create index idx_despesas_id_evento       on public.despesas_eventos (id_evento);
create index idx_despesas_id_categoria    on public.despesas_eventos (id_categoria_despesa);

-- ---------------------------------------------------------------------
-- 3. FUNÇÕES E TRIGGERS
-- ---------------------------------------------------------------------

-- 3.1 is_admin(): o usuário logado é admin?
-- "security definer" = roda com permissão do dono da função, ignorando o RLS
-- da tabela perfis. Sem isso, a política de perfis chamaria a si mesma (loop).
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.perfis
    where user_id = auth.uid() and perfil = 'admin'
  );
$$;

-- 3.2 Ao criar um usuário no login (auth.users), cria a linha em perfis.
-- O nome vem do campo "nome" enviado no cadastro (raw_user_meta_data).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.perfis (user_id, nome, perfil)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'nome', ''), split_part(new.email, '@', 1)),
    'usuario'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3.3 Impede um não-admin de mudar o próprio perfil (ninguém se promove sozinho).
-- Obs.: quando auth.uid() é nulo (SQL Editor / service_role) a regra não bloqueia;
-- é assim que VOCÊ se promove a admin pelo SQL Editor.
create or replace function public.bloquear_mudanca_de_perfil()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is not null and not public.is_admin() then
    if new.perfil is distinct from old.perfil or new.user_id is distinct from old.user_id then
      raise exception 'Você não tem permissão para alterar o tipo de perfil.';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists trg_bloquear_mudanca_de_perfil on public.perfis;
create trigger trg_bloquear_mudanca_de_perfil
  before update on public.perfis
  for each row execute function public.bloquear_mudanca_de_perfil();

-- 3.4 Impede cadastrar convidado além da capacidade do evento.
create or replace function public.validar_capacidade_evento()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_capacidade int;
  v_total      int;
begin
  select capacidade into v_capacidade
  from public.eventos where id_evento = new.id_evento;

  select count(*) into v_total
  from public.convidados where id_evento = new.id_evento;

  if v_total >= v_capacidade then
    raise exception 'Capacidade do evento atingida (% convidados). Aumente a capacidade para adicionar mais.', v_capacidade;
  end if;

  return new;
end;
$$;

drop trigger if exists trg_validar_capacidade on public.convidados;
create trigger trg_validar_capacidade
  before insert on public.convidados
  for each row execute function public.validar_capacidade_evento();

-- ---------------------------------------------------------------------
-- 4. RLS — Row Level Security
-- Com o RLS ligado e SEM política, ninguém acessa nada. Cada política abaixo
-- libera só o que a regra permite. Quem protege os dados é o banco, não o React.
-- ---------------------------------------------------------------------
alter table public.perfis              enable row level security;
alter table public.eventos             enable row level security;
alter table public.convidados          enable row level security;
alter table public.categorias_despesas enable row level security;
alter table public.despesas_eventos    enable row level security;

-- ---- perfis: vê o próprio (admin vê todos); edita só o próprio NOME ----
create policy perfis_select on public.perfis
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy perfis_update_proprio on public.perfis
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Só a coluna "nome" pode ser alterada pela API (segunda camada de proteção).
revoke update on public.perfis from authenticated;
grant  update (nome) on public.perfis to authenticated;

-- ---- eventos: CRUD só do dono; admin só LÊ todos ----
create policy eventos_select on public.eventos
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

create policy eventos_insert on public.eventos
  for insert to authenticated
  with check (user_id = auth.uid());

create policy eventos_update on public.eventos
  for update to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy eventos_delete on public.eventos
  for delete to authenticated
  using (user_id = auth.uid());

-- ---- convidados: só se o evento for do usuário; admin só LÊ ----
create policy convidados_select on public.convidados
  for select to authenticated
  using (
    public.is_admin()
    or exists (select 1 from public.eventos e
               where e.id_evento = convidados.id_evento and e.user_id = auth.uid())
  );

create policy convidados_insert on public.convidados
  for insert to authenticated
  with check (
    exists (select 1 from public.eventos e
            where e.id_evento = convidados.id_evento and e.user_id = auth.uid())
  );

create policy convidados_update on public.convidados
  for update to authenticated
  using (
    exists (select 1 from public.eventos e
            where e.id_evento = convidados.id_evento and e.user_id = auth.uid())
  )
  with check (
    exists (select 1 from public.eventos e
            where e.id_evento = convidados.id_evento and e.user_id = auth.uid())
  );

create policy convidados_delete on public.convidados
  for delete to authenticated
  using (
    exists (select 1 from public.eventos e
            where e.id_evento = convidados.id_evento and e.user_id = auth.uid())
  );

-- ---- despesas_eventos: só se o evento for do usuário; categoria precisa estar ativa ----
create policy despesas_select on public.despesas_eventos
  for select to authenticated
  using (
    public.is_admin()
    or exists (select 1 from public.eventos e
               where e.id_evento = despesas_eventos.id_evento and e.user_id = auth.uid())
  );

create policy despesas_insert on public.despesas_eventos
  for insert to authenticated
  with check (
    exists (select 1 from public.eventos e
            where e.id_evento = despesas_eventos.id_evento and e.user_id = auth.uid())
    and exists (select 1 from public.categorias_despesas c
                where c.id_categoria_despesa = despesas_eventos.id_categoria_despesa and c.ativo)
  );

create policy despesas_update on public.despesas_eventos
  for update to authenticated
  using (
    exists (select 1 from public.eventos e
            where e.id_evento = despesas_eventos.id_evento and e.user_id = auth.uid())
  )
  with check (
    exists (select 1 from public.eventos e
            where e.id_evento = despesas_eventos.id_evento and e.user_id = auth.uid())
    and exists (select 1 from public.categorias_despesas c
                where c.id_categoria_despesa = despesas_eventos.id_categoria_despesa and c.ativo)
  );

create policy despesas_delete on public.despesas_eventos
  for delete to authenticated
  using (
    exists (select 1 from public.eventos e
            where e.id_evento = despesas_eventos.id_evento and e.user_id = auth.uid())
  );

-- ---- categorias_despesas: usuário lê só as ativas; admin faz tudo ----
create policy categorias_select on public.categorias_despesas
  for select to authenticated
  using (ativo or public.is_admin());

create policy categorias_insert_admin on public.categorias_despesas
  for insert to authenticated
  with check (public.is_admin());

create policy categorias_update_admin on public.categorias_despesas
  for update to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy categorias_delete_admin on public.categorias_despesas
  for delete to authenticated
  using (public.is_admin());
