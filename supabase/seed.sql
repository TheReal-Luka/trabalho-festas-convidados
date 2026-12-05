-- =====================================================================
-- seed.sql — dados iniciais. Rode DEPOIS do schema.sql.
-- =====================================================================

insert into public.categorias_despesas (nome, descricao) values
  ('Buffet',         'Comida e serviço de buffet'),
  ('Decoração',      'Flores, balões, mesas e ambientação'),
  ('Local/Aluguel',  'Aluguel do salão ou espaço'),
  ('Música/DJ',      'DJ, banda e som'),
  ('Bebidas',        'Bebidas em geral'),
  ('Convites',       'Impressão e envio de convites'),
  ('Fotografia',     'Fotógrafo e filmagem'),
  ('Lembrancinhas',  'Brindes para os convidados'),
  ('Outros',         'Despesas que não se encaixam nas demais')
on conflict (nome) do nothing;

-- ---------------------------------------------------------------------
-- COMO VIRAR ADMIN (rode SÓ depois de criar sua conta pelo site):
-- Troque MEU_EMAIL_AQUI pelo e-mail que você cadastrou e rode no SQL Editor.
--
-- update perfis set perfil = 'admin'
-- where user_id = (select id from auth.users where email = 'MEU_EMAIL_AQUI');
-- ---------------------------------------------------------------------
