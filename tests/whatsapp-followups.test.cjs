const assert = require('node:assert/strict');
const test = require('node:test');
const { customerContactLinks } = require('../staff/contact-messages.js');

function order(status, method = 'pickup') {
  return {
    customer_name: 'Amina',
    customer_phone: '37212318',
    order_reference: 'KG-123',
    subtotal: 1500,
    payment_method: 'cash',
    method,
    status,
  };
}

test('prepares a status update for a Bahrain customer number', () => {
  const links = customerContactLinks(order('preparing'));
  const url = new URL(links.statusWhatsapp);

  assert.equal(url.pathname, '/97337212318');
  assert.match(url.searchParams.get('text'), /being prepared/);
});

test('prepares delivery-specific ready message', () => {
  const links = customerContactLinks(order('ready', 'delivery'));
  const message = new URL(links.statusWhatsapp).searchParams.get('text');

  assert.match(message, /delivery coordination/);
});

test('prepares a completion message', () => {
  const links = customerContactLinks(order('completed'));
  const message = new URL(links.statusWhatsapp).searchParams.get('text');

  assert.match(message, /is complete/);
});
