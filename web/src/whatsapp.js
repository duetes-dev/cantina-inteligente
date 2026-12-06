export function whatsappOrderUrl(number, order) {
  if (!/^[1-9][0-9]{9,14}$/.test(number || '') || !order?.items?.length) return null;
  const pickup = new Date(order.pickup_at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  const price = cents => (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const lines = [
    `Olá! Fiz o pedido #${order.id} na Entretempo.`,
    `Cliente: ${order.customer_name}`,
    `Retirada: ${pickup}`,
    '',
    ...order.items.map(item => `${item.quantity}x ${item.name} — ${price(item.unitPriceCents * item.quantity)}`),
    '',
    `Total: ${price(order.total_cents)}`,
  ];
  return `https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`;
}
