import test from 'node:test';
import assert from 'node:assert/strict';
import { canTransition, validateOrderInput } from '../src/app.js';

const now = Date.parse('2026-01-01T12:00:00Z');
const valid = { pickupAt: '2026-01-01T13:00:00Z', items: [{ productId: 1, quantity: 2 }] };
test('pedido válido é aceito', () => assert.equal(validateOrderInput(valid, now).items[0].quantity, 2));
test('retirada no passado é recusada', () => assert.throws(() => validateOrderInput({ ...valid, pickupAt: '2026-01-01T11:00:00Z' }, now)));
test('retirada após sete dias é recusada', () => assert.throws(() => validateOrderInput({ ...valid, pickupAt: '2026-01-09T12:00:00Z' }, now)));
test('itens duplicados são recusados', () => assert.throws(() => validateOrderInput({ ...valid, items: [valid.items[0], valid.items[0]] }, now)));
test('pedido vazio é recusado', () => assert.throws(() => validateOrderInput({ ...valid, items: [] }, now)));
test('quantidade inválida é recusada', () => assert.throws(() => validateOrderInput({ ...valid, items: [{ productId: 1, quantity: 0 }] }, now)));
test('cantina avança para preparo', () => assert.equal(canTransition('received', 'preparing', true, false), true));
test('cantina não pula etapas', () => assert.equal(canTransition('received', 'ready', true, false), false));
test('aluno cancela somente antes do preparo', () => { assert.equal(canTransition('received', 'cancelled', false, true), true); assert.equal(canTransition('preparing', 'cancelled', false, true), false); });
test('terceiro não cancela pedido', () => assert.equal(canTransition('received', 'cancelled', false, false), false));
