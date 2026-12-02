export function imageUrl(image, width) {
  return `/images/shoes/${image}-${width}.jpg`;
}

export function formatPrice(price) {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0,
  }).format(price);
}

export function calculateDiscount(price, discount) {
  return Math.round(price * (1 - discount / 100));
}

export function getStockStatus(stock) {
  if (stock <= 0) return 'Нет в наличии';
  if (stock < 5) return 'Заканчивается';
  return 'В наличии';
}

export function createShortDescription(description, limit = 86) {
  if (description.length <= limit) return description;
  return `${description.slice(0, limit).trimEnd()}…`;
}

export function getSizeOptions(sizeRange) {
  const [first, last] = sizeRange.split(/[–-]/).map((size) => size.trim());
  const standardSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const firstIndex = standardSizes.indexOf(first);
  const lastIndex = standardSizes.indexOf(last);
  if (firstIndex !== -1 && lastIndex !== -1) return standardSizes.slice(firstIndex, lastIndex + 1);
  if (Number.isFinite(Number(first)) && Number.isFinite(Number(last))) {
    return Array.from({ length: Number(last) - Number(first) + 1 }, (_, index) => String(Number(first) + index));
  }
  return [sizeRange];
}
