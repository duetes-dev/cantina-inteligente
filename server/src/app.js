import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z, ZodError } from 'zod';

const idSchema = z.coerce.number().int().positive();
const emailSchema = z.string().trim().email().max(254).transform(value => value.toLowerCase());
const passwordSchema = z.string().min(10, 'A senha deve ter pelo menos 10 caracteres.').max(72).refine(value => Buffer.byteLength(value, 'utf8') <= 72, 'A senha deve ter no máximo 72 bytes.');
const productSchema = z.object({
  categoryId: idSchema,
  name: z.string().trim().min(2).max(100),
  description: z.string().trim().max(240).default(""),
  priceCents: z.number().int().min(1).max(1000000),
  stock: z.number().int().min(0).max(100000),
  active: z.boolean().default(true),
  imageData: z.union([
    z.string()
      .max(5600000)
      .regex(
        /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/,
        "A imagem deve ser JPG, PNG ou WEBP."
      ),
    z.literal(""),
    z.null(),
  ]).optional(),
});
const orderSchema = z.object({ pickupAt: z.string().datetime({ offset: true }), items: z.array(z.object({ productId: idSchema, quantity: z.number().int().min(1).max(20) })).min(1).max(30) });
const statuses = ['received', 'preparing', 'ready', 'delivered', 'cancelled'];
const nextStatus = { received: 'preparing', preparing: 'ready', ready: 'delivered' };

export class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }
export function validateOrderInput(input, now = Date.now()) {
  const parsed = orderSchema.parse(input);
  const pickup = new Date(parsed.pickupAt).getTime();
  if (pickup <= now || pickup > now + 7 * 24 * 60 * 60 * 1000) throw new HttpError(400, 'Escolha uma retirada futura dentro dos próximos 7 dias.');
  if (new Set(parsed.items.map(item => item.productId)).size !== parsed.items.length) throw new HttpError(400, 'Um produto não pode aparecer mais de uma vez no pedido.');
  return parsed;
}
export function canTransition(current, target, isStaff, isOwner) {
  return (isStaff && nextStatus[current] === target) || (isOwner && current === 'received' && target === 'cancelled');
}
const asyncRoute = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export function createApp(pool, settings) {
  const app = express();
  app.use(helmet());
  app.use(cors({ origin: settings.clientOrigin.split(',').map(origin => origin.trim()) }));
  app.use(express.json({ limit: '6mb' }));
  const authLimit = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: true, legacyHeaders: false, message: { error: 'Muitas tentativas. Tente novamente mais tarde.' } });
  const tokenFor = user => jwt.sign({ sub: String(user.id) }, settings.jwtSecret, { expiresIn: '8h' });
  const safeUser = user => ({ id: user.id, name: user.name, email: user.email, role: user.role });
  const authenticate = asyncRoute(async (req, _res, next) => {
    const token = req.headers.authorization?.match(/^Bearer (.+)$/i)?.[1];
    if (!token) throw new HttpError(401, 'Entre na sua conta para continuar.');
    let payload;
    try { payload = jwt.verify(token, settings.jwtSecret); } catch { throw new HttpError(401, 'Sessão inválida ou expirada. Entre novamente.'); }
    const id = idSchema.safeParse(payload.sub);
    if (!id.success) throw new HttpError(401, 'Sessão inválida.');
    const { rows } = await pool.query('SELECT id,name,email,role FROM users WHERE id=$1', [id.data]);
    if (!rows[0]) throw new HttpError(401, 'Sessão inválida.');
    req.user = rows[0]; next();
  });
  const staff = (req, _res, next) => req.user.role === 'staff' ? next() : next(new HttpError(403, 'Acesso exclusivo da cantina.'));
  const transaction = async fn => {
    const client = await pool.connect();
    try { await client.query('BEGIN'); const result = await fn(client); await client.query('COMMIT'); return result; }
    catch (error) { await client.query('ROLLBACK'); throw error; }
    finally { client.release(); }
  };

  app.get('/api/health', asyncRoute(async (_req, res) => { await pool.query('SELECT 1'); res.json({ status: 'ok' }); }));
  app.post('/api/auth/register', authLimit, asyncRoute(async (req, res) => {
    const data = z.object({ name: z.string().trim().min(2).max(100), email: emailSchema, password: passwordSchema }).parse(req.body);
    const hash = await bcrypt.hash(data.password, 12);
    const { rows } = await pool.query('INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) RETURNING id,name,email,role', [data.name, data.email, hash]);
    res.status(201).json({ user: safeUser(rows[0]), token: tokenFor(rows[0]) });
  }));
  app.post('/api/auth/login', authLimit, asyncRoute(async (req, res) => {
    const data = z.object({ email: emailSchema, password: z.string().max(72).refine(value => Buffer.byteLength(value, 'utf8') <= 72, 'Senha inválida.') }).parse(req.body);
    const { rows } = await pool.query('SELECT * FROM users WHERE email=$1', [data.email]);
    if (!rows[0] || !(await bcrypt.compare(data.password, rows[0].password_hash))) throw new HttpError(401, 'E-mail ou senha inválidos.');
    res.json({ user: safeUser(rows[0]), token: tokenFor(rows[0]) });
  }));
  app.get('/api/auth/me', authenticate, (req, res) => res.json({ user: safeUser(req.user) }));

  app.get('/api/settings', asyncRoute(async (_req, res) => {
    const { rows } = await pool.query('SELECT whatsapp_number FROM store_settings WHERE id=1');
    res.json({ whatsappNumber: rows[0]?.whatsapp_number ?? null });
  }));
  app.put('/api/settings', authenticate, staff, asyncRoute(async (req, res) => {
    const { whatsappNumber } = z.object({ whatsappNumber: z.union([z.string().regex(/^[1-9][0-9]{9,14}$/, 'Informe o número com código do país e DDD, somente dígitos.'), z.null()]) }).parse(req.body);
    const { rows } = await pool.query('INSERT INTO store_settings(id,whatsapp_number) VALUES(1,$1) ON CONFLICT(id) DO UPDATE SET whatsapp_number=EXCLUDED.whatsapp_number RETURNING whatsapp_number', [whatsappNumber]);
    res.json({ whatsappNumber: rows[0].whatsapp_number });
  }));

  app.get('/api/categories', asyncRoute(async (_req, res) => res.json((await pool.query('SELECT * FROM categories ORDER BY name')).rows)));
  app.post('/api/categories', authenticate, staff, asyncRoute(async (req, res) => {
    const { name } = z.object({ name: z.string().trim().min(2).max(60) }).parse(req.body);
    res.status(201).json((await pool.query('INSERT INTO categories(name) VALUES($1) RETURNING *', [name])).rows[0]);
  }));
  app.patch('/api/categories/:id', authenticate, staff, asyncRoute(async (req, res) => {
    const { name } = z.object({ name: z.string().trim().min(2).max(60) }).parse(req.body);
    const { rows } = await pool.query('UPDATE categories SET name=$1 WHERE id=$2 RETURNING *', [name, idSchema.parse(req.params.id)]);
    if (!rows[0]) throw new HttpError(404, 'Categoria não encontrada.'); res.json(rows[0]);
  }));
  app.delete('/api/categories/:id', authenticate, staff, asyncRoute(async (req, res) => {
    const result = await pool.query('DELETE FROM categories WHERE id=$1', [idSchema.parse(req.params.id)]);
    if (!result.rowCount) throw new HttpError(404, 'Categoria não encontrada.'); res.status(204).end();
  }));
  app.get('/api/products', asyncRoute(async (req, res) => {
    const search = z.string().max(100).parse(req.query.search || '');
    const category = req.query.category ? idSchema.parse(req.query.category) : null;
    const { rows } = await pool.query("SELECT p.*, c.name AS category_name FROM products p JOIN categories c ON c.id=p.category_id WHERE p.active=true AND ($1::text='' OR p.name ILIKE '%' || $1 || '%') AND ($2::int IS NULL OR p.category_id=$2) ORDER BY p.name", [search, category]);
    res.json(rows);
  }));
  app.get('/api/admin/products', authenticate, staff, asyncRoute(async (_req, res) => res.json((await pool.query('SELECT p.*,c.name AS category_name FROM products p JOIN categories c ON c.id=p.category_id ORDER BY p.name')).rows)));
  app.post('/api/products', authenticate, staff, asyncRoute(async (req, res) => {
    const p = productSchema.parse(req.body);

    const { rows } = await pool.query(
      `INSERT INTO products
    (category_id, name, description, price_cents, stock, active, image_data)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *`,
      [
        p.categoryId,
        p.name,
        p.description,
        p.priceCents,
        p.stock,
        p.active,
        p.imageData || null,
      ]
    );

    res.status(201).json(rows[0]);
  }));
  app.put('/api/products/:id', authenticate, staff, asyncRoute(async (req, res) => {
    const p = productSchema.parse(req.body);
    const version = z.number().int().min(0).parse(req.body.version);
    const id = idSchema.parse(req.params.id);

    const { rows } = await pool.query(
      `UPDATE products
    SET category_id = $1,
        name = $2,
        description = $3,
        price_cents = $4,
        stock = $5,
        active = $6,
        image_data = $7,
        version = version + 1
    WHERE id = $8 AND version = $9
    RETURNING *`,
      [
        p.categoryId,
        p.name,
        p.description,
        p.priceCents,
        p.stock,
        p.active,
        p.imageData || null,
        id,
        version,
      ]
    );

    if (!rows[0]) {
      const exists = await pool.query(
        'SELECT id FROM products WHERE id = $1',
        [id]
      );

      if (!exists.rowCount) {
        throw new HttpError(404, 'Produto não encontrado.');
      }

      throw new HttpError(
        409,
        'O produto mudou desde que você abriu a edição. Atualize a lista e tente novamente.'
      );
    }

    res.json(rows[0]);
  }));
  app.delete('/api/products/:id', authenticate, staff, asyncRoute(async (req, res) => {
    const { rows } = await pool.query('UPDATE products SET active=false,version=version+1 WHERE id=$1 RETURNING id', [idSchema.parse(req.params.id)]);
    if (!rows[0]) throw new HttpError(404, 'Produto não encontrado.'); res.status(204).end();
  }));

  app.post('/api/orders', authenticate, asyncRoute(async (req, res) => {
    const data = validateOrderInput(req.body);
    const order = await transaction(async client => {
      const ids = data.items.map(item => item.productId).sort((a, b) => a - b);
      const { rows } = await client.query('SELECT * FROM products WHERE id=ANY($1::int[]) ORDER BY id FOR UPDATE', [ids]);
      if (rows.length !== ids.length) throw new HttpError(404, 'Um dos produtos não foi encontrado.');
      let total = 0;
      for (const item of data.items) {
        const product = rows.find(row => row.id === item.productId);
        if (!product.active || product.stock < item.quantity) throw new HttpError(409, `Estoque insuficiente ou produto indisponível: ${product.name}.`);
        total += product.price_cents * item.quantity;
      }
      const created = (await client.query('INSERT INTO orders(user_id,pickup_at,total_cents) VALUES($1,$2,$3) RETURNING *', [req.user.id, data.pickupAt, total])).rows[0];
      for (const item of data.items) {
        const product = rows.find(row => row.id === item.productId);
        await client.query('UPDATE products SET stock=stock-$1,version=version+1 WHERE id=$2', [item.quantity, item.productId]);
        await client.query('INSERT INTO order_items(order_id,product_id,product_name,unit_price_cents,quantity) VALUES($1,$2,$3,$4,$5)', [created.id, product.id, product.name, product.price_cents, item.quantity]);
      }
      return {
        ...created, customer_name: req.user.name, items: data.items.map(item => {
          const product = rows.find(row => row.id === item.productId);
          return { productId: product.id, name: product.name, quantity: item.quantity, unitPriceCents: product.price_cents };
        })
      };
    });
    res.status(201).json(order);
  }));
  app.get('/api/orders', authenticate, asyncRoute(async (req, res) => {
    const status = req.query.status ? z.enum(statuses).parse(req.query.status) : null;
    const { rows } = await pool.query(`SELECT o.*,u.name AS customer_name, COALESCE(json_agg(json_build_object('productId',i.product_id,'name',i.product_name,'quantity',i.quantity,'unitPriceCents',i.unit_price_cents) ORDER BY i.id) FILTER (WHERE i.id IS NOT NULL),'[]') AS items FROM orders o JOIN users u ON u.id=o.user_id LEFT JOIN order_items i ON i.order_id=o.id WHERE ($1::boolean OR o.user_id=$2) AND ($3::text IS NULL OR o.status=$3) GROUP BY o.id,u.name ORDER BY o.created_at DESC`, [req.user.role === 'staff', req.user.id, status]);
    res.json(rows);
  }));
  app.patch('/api/orders/:id/status', authenticate, asyncRoute(async (req, res) => {
    const id = idSchema.parse(req.params.id);
    const { status } = z.object({ status: z.enum(statuses) }).parse(req.body);
    const order = await transaction(async client => {
      const { rows } = await client.query('SELECT * FROM orders WHERE id=$1 FOR UPDATE', [id]);
      const current = rows[0];
      if (!current) throw new HttpError(404, 'Pedido não encontrado.');
      if (req.user.role !== 'staff' && current.user_id !== req.user.id) throw new HttpError(403, 'Você não pode alterar este pedido.');
      if (!canTransition(current.status, status, req.user.role === 'staff', current.user_id === req.user.id)) throw new HttpError(409, 'Esta mudança de status não é permitida.');
      if (status === 'cancelled') {
        const items = (await client.query('SELECT product_id,quantity FROM order_items WHERE order_id=$1 ORDER BY product_id', [id])).rows;
        for (const item of items) await client.query('UPDATE products SET stock=stock+$1,version=version+1 WHERE id=$2', [item.quantity, item.product_id]);
      }
      return (await client.query('UPDATE orders SET status=$1,updated_at=now() WHERE id=$2 RETURNING *', [status, id])).rows[0];
    }); res.json(order);
  }));
  app.use((_req, _res, next) => next(new HttpError(404, 'Rota não encontrada.')));
  app.use((err, _req, res, _next) => {
    if (err instanceof ZodError) return res.status(400).json({ error: err.issues[0]?.message || 'Dados inválidos.', details: err.issues.map(issue => ({ field: issue.path.join('.'), message: issue.message })) });
    if (err.code === '23505') return res.status(409).json({ error: 'Este registro já existe.' });
    if (err.code === '23503') return res.status(409).json({ error: 'Registro relacionado não encontrado ou ainda em uso.' });
    if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON inválido.' });
    if (err.status && err.status < 500) return res.status(err.status).json({ error: err.message });
    console.error(err); res.status(500).json({ error: 'Não foi possível concluir a operação.' });
  });
  return app;
}
