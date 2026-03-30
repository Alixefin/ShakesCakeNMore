export function formatWhatsAppMessage(cartItems, customerInfo, settings) {
  const businessName = settings?.businessName || 'Shakes Cake and More';
  const currency = settings?.currencySymbol || '₦';

  const itemLines = cartItems.map(item => {
    let total = item.price * item.quantity;
    let savedMsg = '';
    if (item.hasQuantityDiscount && item.discountMinQuantity && item.quantity >= item.discountMinQuantity && item.discountAmount) {
      const discountMultipliers = Math.floor(item.quantity / item.discountMinQuantity);
      const savedAmount = item.discountAmount * discountMultipliers;
      total -= savedAmount;
      savedMsg = ` (Bundle Saver: -${currency}${savedAmount.toLocaleString()})`;
    }
    return `${item.quantity}x ${item.name} — ${currency}${total.toLocaleString()}${savedMsg}`;
  });

  const grandTotal = cartItems.reduce((sum, item) => {
    let itemTotal = item.price * item.quantity;
    if (item.hasQuantityDiscount && item.discountMinQuantity && item.quantity >= item.discountMinQuantity && item.discountAmount) {
      const discountMultipliers = Math.floor(item.quantity / item.discountMinQuantity);
      itemTotal -= (item.discountAmount * discountMultipliers);
    }
    return sum + itemTotal;
  }, 0);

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
