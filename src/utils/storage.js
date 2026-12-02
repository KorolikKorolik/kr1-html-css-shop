import { products } from '../data/products';
import { getSizeOptions } from './product';

export const cartStorageKey = 'forma-cart-v1';
export const reviewsStorageKey = 'forma-reviews-v1';

export function readStorage(key, fallback) {
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.error(`Не удалось прочитать данные ${key} из localStorage.`, error);
    return fallback;
  }
}

export function readCart() {
  const stored = readStorage(cartStorageKey, []);
  if (!Array.isArray(stored)) {
    console.error('Сохранённая корзина имеет неверный формат.');
    return [];
  }

  const validItems = stored.filter((item) => {
    if (!item || typeof item !== 'object') return false;
    const product = products.find((candidate) => candidate.id === item.productId);
    return product
      && getSizeOptions(product.sizes).includes(item.size)
      && Number.isInteger(item.quantity)
      && item.quantity > 0
      && item.quantity <= product.stock;
  });
  if (validItems.length !== stored.length) console.warn('Некорректные позиции удалены из корзины.');
  return validItems;
}

export function readReviews() {
  const stored = readStorage(reviewsStorageKey, {});
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) {
    console.error('Сохранённые отзывы имеют неверный формат.');
    return {};
  }

  return Object.fromEntries(Object.entries(stored).map(([productId, entries]) => {
    if (!Array.isArray(entries)) {
      console.warn(`Отзывы товара ${productId} имеют неверный формат.`);
      return [productId, []];
    }
    return [productId, entries.filter((review) => (
      review
      && typeof review.id === 'string'
      && typeof review.name === 'string'
      && Number.isInteger(review.rating)
      && review.rating >= 1
      && review.rating <= 5
      && typeof review.text === 'string'
      && typeof review.date === 'string'
    ))];
  }));
}
