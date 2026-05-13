/**
 * Fiyatı Türk Lirası formatında gösterir
 * Örnek: 29.99 → "₺29,99"
 */
export const formatPrice = (amount) => {
  if (amount == null || isNaN(amount)) return '₺0,00'
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}
