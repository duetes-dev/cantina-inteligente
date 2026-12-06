-- Dados fictícios para o cardápio. Execute após schema.sql.
-- Reexecutar não altera produtos já cadastrados com o mesmo nome.

INSERT INTO categories (name)
VALUES ('Salgados'), ('Bebidas'), ('Doces')
ON CONFLICT (name) DO NOTHING;

INSERT INTO products (category_id, name, description, price_cents, stock)
SELECT categories.id, sample.name, sample.description, sample.price_cents, sample.stock
FROM (VALUES
  ('Salgados', 'Pão de queijo', 'Quentinho e feito para o intervalo.', 650, 30),
  ('Salgados', 'Sanduíche natural', 'Frango, cenoura e folhas.', 1200, 20),
  ('Salgados', 'Esfiha de carne', 'Massa macia com recheio de carne.', 850, 25),
  ('Bebidas', 'Suco de laranja', 'Garrafa de 300 ml.', 750, 25),
  ('Bebidas', 'Água mineral', 'Garrafa de 500 ml.', 400, 40),
  ('Doces', 'Cookie de chocolate', 'Uma pausa doce para o dia.', 600, 20)
) AS sample(category_name, name, description, price_cents, stock)
JOIN categories ON categories.name = sample.category_name
WHERE NOT EXISTS (SELECT 1 FROM products WHERE products.name = sample.name);

-- A conta da cantina é criada pelo comando npm run db:seed,
-- que aplica hash à senha configurada no .env; não há senha em texto neste SQL.
