import test from 'node:test';
import assert from 'node:assert/strict';
import { whatsappOrderUrl } from '../../web/src/whatsapp.js';

test('mensagem de WhatsApp usa dados e preço registrados no pedido', () => {
  const order = { id: 8, customer_name: 'Ana & João', pickup_at: '2026-12-07T15:00:00Z', total_cents: 1300, items: [{ name: 'Pão de queijo', quantity: 2, unitPriceCents: 650 }] };
  const url = new URL(whatsappOrderUrl('5511999999999', order));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/5511999999999');
  assert.match(url.searchParams.get('text'), /Pedido|pedido/);
  assert.match(url.searchParams.get('text'), /Ana & João/);
  assert.match(url.searchParams.get('text'), /2x Pão de queijo/);
  assert.match(url.searchParams.get('text'), /13,00/);
});

test('não cria link para número inválido ou pedido vazio', () => {
  assert.equal(whatsappOrderUrl('abc', { items: [{}] }), null);
  assert.equal(whatsappOrderUrl('5511999999999', { items: [] }), null);
});
