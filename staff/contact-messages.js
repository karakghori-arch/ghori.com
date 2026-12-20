(() => {
  function customerContactLinks(order) {
    let phone = String(order?.customer_phone || '').replace(/\D/g, '');
    if (phone.startsWith('00')) phone = phone.slice(2);
    if (phone.length === 8) phone = `973${phone}`;
    if (phone.length < 11 || phone.length > 15) return null;

    const name = String(order.customer_name || 'there').trim() || 'there';
    const reference = String(order.order_reference || '').trim();
    const subtotal = (Number(order.subtotal) / 1000).toFixed(3);
    const paymentMessage = order.payment_method === 'benefitpay'
      ? `BenefitPay was selected for order ${reference} (BHD ${subtotal}). Please wait for Karak Ghori staff to confirm your order and share verified payment instructions. Do not send payment before staff confirms. Call +973 3721 2318 if you need help.`
      : `We received order ${reference} (BHD ${subtotal}). Karak Ghori staff will confirm availability shortly. Call +973 3721 2318 if you need help.`;
    const orderMessage = `Hello ${name}, Karak Ghori received your order ${reference} (BHD ${subtotal}). Staff will confirm availability and any delivery charge. Reply here or call +973 3721 2318 if you need help.`;
    const confirmationMessage = `Hello ${name}, we confirm order ${reference} for BHD ${subtotal}. Please reply to this WhatsApp message to acknowledge the confirmation. Karak Ghori`;
    const status = ['received', 'preparing', 'ready', 'completed'].includes(order.status) ? order.status : 'received';
    const statusMessage = {
      received: confirmationMessage,
      preparing: `Hello ${name}, order ${reference} (BHD ${subtotal}) is confirmed and being prepared. We'll message you when it is ready. Karak Ghori`,
      ready: `Hello ${name}, order ${reference} (BHD ${subtotal}) is ready for ${order.method === 'delivery' ? 'delivery coordination' : 'collection'}. Karak Ghori`,
      completed: `Hello ${name}, order ${reference} (BHD ${subtotal}) is complete. Thank you for choosing Karak Ghori!`,
    }[status];
    const whatsapp = (message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    const sms = (message) => `sms:+${phone}?body=${encodeURIComponent(message)}`;

    return {
      call: `tel:+${phone}`,
      sms: sms(orderMessage),
      whatsapp: whatsapp(orderMessage),
      confirmationWhatsapp: whatsapp(confirmationMessage),
      statusWhatsapp: whatsapp(statusMessage),
      confirmationSms: sms(confirmationMessage),
      paymentSms: sms(paymentMessage),
      paymentWhatsapp: whatsapp(paymentMessage),
    };
  }

  const api = Object.freeze({ customerContactLinks });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.KarakGhoriContactMessages = api;
})();
