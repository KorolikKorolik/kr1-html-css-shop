import React from 'react';
import { calculateDiscount, createShortDescription, formatPrice, imageUrl } from '../utils/product';

export function ProductImage({ product, eager = false }) {
  return (
    <img
      className="product-image"
      src={imageUrl(product.image, 640)}
      srcSet={`${imageUrl(product.image, 320)} 320w, ${imageUrl(product.image, 640)} 640w, ${imageUrl(product.image, 960)} 960w`}
      sizes="(max-width: 640px) 90vw, (max-width: 960px) 45vw, 30vw"
      alt={product.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

export default function ProductCard({ product, onAddToCart, compareSelected = false, onCompare }) {
  const salePrice = calculateDiscount(product.price, product.discount);
  return (
    <article className="product-card">
      <a className="product-visual" href={`product.html?id=${product.id}`}>
        <ProductImage product={product} />
        {product.discount > 0 && <span className="sale-tag">−{product.discount}%</span>}
        {product.stock === 0 && <span className="stock-tag">Нет в наличии</span>}
        <span className="quick-view" aria-hidden="true">Смотреть товар <span>↗</span></span>
      </a>
      <div className="product-info">
        <div className="product-meta"><span>{product.category}</span><span>{product.color}</span></div>
        <h3 className="product-name"><a href={`product.html?id=${product.id}`}>{product.name}</a></h3>
        <p className="product-description">{createShortDescription(product.description)}</p>
        <div className="product-card-bottom">
          <div className="price-line">
            <span className="price">{formatPrice(salePrice)}</span>
            {product.discount > 0 && <del className="old-price">{formatPrice(product.price)}</del>}
          </div>
          {onCompare && (
            <label className="compare-control">
              <input type="checkbox" checked={compareSelected} onChange={(event) => onCompare(product, event.target.checked)} />
              <span>Сравнить</span>
            </label>
          )}
          {onAddToCart && (
            <button className="text-button order-link" type="button" onClick={() => onAddToCart(product)} disabled={product.stock === 0}>
              {product.stock === 0 ? 'Распродано' : 'В корзину'} <span aria-hidden="true">+</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
