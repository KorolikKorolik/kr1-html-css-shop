import React, { useEffect } from 'react';
import { products } from '../data/products';
import { calculateDiscount, formatPrice, getStockStatus } from '../utils/product';
import ProductCard, { ProductImage } from '../components/ProductCard';

function ReviewForm({ onSubmit }) {
  function submitReview(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSubmit({
      name: String(formData.get('name')).trim(),
      rating: Number(formData.get('rating')),
      text: String(formData.get('review')).trim(),
    });
    event.currentTarget.reset();
  }

  return (
    <form className="review-form" onSubmit={submitReview}>
      <label>Ваше имя<input name="name" type="text" autoComplete="name" minLength="2" required /></label>
      <fieldset className="rating-fieldset">
        <legend>Оценка</legend>
        <div className="rating-options">
          {[5, 4, 3, 2, 1].map((rating) => (
            <label key={rating} title={`${rating} из 5`}>
              <input type="radio" name="rating" value={rating} required />
              <span aria-hidden="true">★</span>
              <span className="sr-only">{rating} из 5</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>Отзыв<textarea name="review" rows="4" minLength="5" maxLength="1000" required /></label>
      <button className="button button-dark" type="submit">Опубликовать отзыв <span aria-hidden="true">↗</span></button>
    </form>
  );
}

export default function ProductPage({ onAddToCart, reviews, onReviewSubmit }) {
  const id = Number(new URLSearchParams(window.location.search).get('id'));
  const product = products.find((item) => item.id === id);

  useEffect(() => {
    document.title = product ? `${product.name} — FORMA` : 'Товар не найден — FORMA';
  }, [product]);

  if (!product) {
    return <section className="page-intro"><p className="eyebrow">ОШИБКА 404</p><h1>Товар не найден<span>.</span></h1><a className="button button-dark" href="catalog.html">Вернуться в каталог</a></section>;
  }

  const salePrice = calculateDiscount(product.price, product.discount);
  const productReviews = reviews[product.id] || [];
  const averageRating = productReviews.length
    ? productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length
    : 0;
  const specificationRows = [
    ['Категория', product.category],
    ['Материалы', product.material],
    ['Размеры', product.sizes],
    ['Цвет', product.color],
    ['Наличие', getStockStatus(product.stock)],
  ];

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки"><a href="index.html">Главная</a><span aria-hidden="true">/</span><a href="catalog.html">Каталог</a><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span></nav>
      <section className="product-detail">
        <div className="detail-image-wrap"><ProductImage product={product} eager /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category.toUpperCase()} · FORMA 2026</p>
          <h1>{product.name}<span>.</span></h1>
          <p className="detail-color">{product.color}</p>
          <p className="detail-price">{formatPrice(salePrice)} {product.discount > 0 && <del>{formatPrice(product.price)}</del>}</p>
          {product.discount > 0 && <span className="detail-sale">−{product.discount}% на эту модель</span>}
          <p className="detail-description">{product.description}</p>
          <div className="size-note"><span>РАЗМЕРЫ</span><strong>{product.sizes}</strong><a href="contacts.html">Нужна помощь с размером?</a></div>
          <button className="button button-dark detail-order" type="button" disabled={product.stock === 0} onClick={() => onAddToCart(product)}>{product.stock === 0 ? 'Нет в наличии' : 'Выбрать размер и добавить в корзину'} <span aria-hidden="true">+</span></button>
          <div className="detail-specs">
            {specificationRows.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </div>
        </div>
      </section>
      <section className="reviews content-section" id="reviews">
        <div className="section-heading">
          <div><p className="eyebrow">ОТЗЫВЫ</p><h2>Мнения покупателей<span>.</span></h2></div>
          <p className="reviews-summary" aria-live="polite">
            {productReviews.length
              ? `${averageRating.toFixed(1)} из 5 · ${productReviews.length} ${productReviews.length === 1 ? 'отзыв' : 'отзывов'}`
              : 'Пока нет отзывов'}
          </p>
        </div>
        <div className="reviews-layout">
          <div className="review-list" aria-live="polite">
            {productReviews.length ? productReviews.map((review) => (
              <article className="review-card" key={review.id}>
                <div className="review-card-heading"><strong>{review.name}</strong><time>{review.date}</time></div>
                <div className="review-stars" role="img" aria-label={`Оценка: ${review.rating} из 5`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</div>
                <p>{review.text}</p>
              </article>
            )) : <p className="review-empty">Поделитесь впечатлением об этой паре — ваш отзыв увидят другие покупатели.</p>}
          </div>
          <div className="review-form-wrap">
            <h3>Оставить отзыв</h3>
            <ReviewForm onSubmit={(review) => onReviewSubmit(product, review)} />
          </div>
        </div>
      </section>
      <section className="more-products content-section">
        <div className="section-heading"><div><p className="eyebrow">КАТАЛОГ</p><h2>Другие товары<span>.</span></h2></div><a className="underlined-link" href="catalog.html">В каталог <span aria-hidden="true">↗</span></a></div>
        <div className="product-grid">{products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => <ProductCard key={item.id} product={item} onAddToCart={onAddToCart} />)}</div>
      </section>
    </>
  );
}
