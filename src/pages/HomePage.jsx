import React from 'react';
import { imageFiles, products } from '../data/products';
import { imageUrl } from '../utils/product';
import ProductCard from '../components/ProductCard';

export default function HomePage({ onAddToCart }) {
  const featured = products.slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h1>Обувь<br />FORMA</h1>
          <p className="hero-description">Обувь для города, прогулок и особых случаев. Подберите свою пару в каталоге.</p>
          <a className="button button-light" href="catalog.html">Перейти в каталог <span aria-hidden="true">↗</span></a>
          <span className="hero-index">КРОССОВКИ · БОТИНКИ · ТУФЛИ</span>
        </div>
        <div className="hero-art">
          <img
            src={imageUrl(imageFiles.trailBoots, 1400)}
            srcSet={`${imageUrl(imageFiles.trailBoots, 640)} 640w, ${imageUrl(imageFiles.trailBoots, 1000)} 1000w, ${imageUrl(imageFiles.trailBoots, 1400)} 1400w`}
            sizes="(max-width: 760px) 100vw, 54vw"
            alt="Коричневые кожаные ботинки на тёмном фоне"
            fetchPriority="high"
          />
        </div>
      </section>
      <section className="ticker" aria-label="Категории товаров">
        <span>КРОССОВКИ</span><i>✳</i><span>КЕДЫ</span><i>✳</i><span>БОТИНКИ</span><i>✳</i><span>ТУФЛИ</span>
      </section>
      <section className="content-section featured-section" id="popular">
        <div className="section-heading">
          <div><p className="eyebrow">КАТАЛОГ</p><h2>Товары<span>.</span></h2></div>
          <a className="underlined-link" href="catalog.html">Весь каталог <span aria-hidden="true">↗</span></a>
        </div>
        <div className="product-grid">
          {featured.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />)}
        </div>
      </section>
      <section className="faq-section content-section">
        <div><p className="eyebrow">ИНФОРМАЦИЯ</p><h2>Частые вопросы<span>.</span></h2></div>
        <div className="faq-list">
          <details><summary>Как выбрать размер обуви?<span>+</span></summary><p>В карточке товара указана размерная сетка. Выберите доступный размер перед добавлением пары в корзину.</p></details>
          <details><summary>Как оформить заказ?<span>+</span></summary><p>Добавьте выбранные модели и размеры в корзину, измените количество при необходимости и нажмите «Оформить заказ».</p></details>
          <details><summary>Можно ли вернуть обувь?<span>+</span></summary><p>Да, в течение 14 дней при сохранении товарного вида и упаковки. Напишите нам, и мы расскажем о порядке возврата.</p></details>
        </div>
      </section>
    </>
  );
}
