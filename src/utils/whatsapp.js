export function formatWhatsAppMessage(cartItems, customerInfo, settings) {
  const businessName = settings?.businessName || 'Shakes Cake and More';
  const currency = settings?.currencySymbol || '₦';

  const itemLines = cartItems.map(item => {
    const total = item.price * item.quantity;
    return `${item.quantity}x ${item.name} — ${currency}${total.toLocaleString()}`;
  });

  const grandTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const parts = [
    `🎂 NEW ORDER — ${businessName}`,
    ``,
    `Customer: ${customerInfo.fullName}`,
    `Phone: ${customerInfo.phone}`,
    `Address: ${customerInfo.address}`,
    `Type: ${customerInfo.deliveryType}${customerInfo.deliveryDate ? ` | Date: ${customerInfo.deliveryDate}` : ''}`,
    `──────────────────────`,
    ...itemLines,
    `──────────────────────`,
    `TOTAL: ${currency}${grandTotal.toLocaleString()}`,
  ];

  if (customerInfo.notes) {
    parts.push(`Note: ${customerInfo.notes}`);
  }

  parts.push(`— Sent via ShakesCake Online Menu`);

  return parts.join('\n');
}

export function getWhatsAppUrl(message, phoneNumber) {
  const cleanNumber = phoneNumber.replace(/[\s\-\+\(\)]/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
