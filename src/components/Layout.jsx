import React from 'react';

export function Header({ page, cartCount, onOpenCart }) {
  const nav = [
    ['Главная', 'index.html', 'home'],
    ['Каталог', 'catalog.html', 'catalog'],
    ['Контакты', 'contacts.html', 'contacts'],
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="index.html" aria-label="FORMA — на главную">
          FORMA<span className="brand-dot">.</span>
        </a>
        <nav className="site-nav" aria-label="Основная навигация">
          {nav.map(([label, href, id]) => (
            <a className={page === id ? 'nav-link is-active' : 'nav-link'} href={href} key={id} aria-current={page === id ? 'page' : undefined}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-cta" href="catalog.html">В каталог <span aria-hidden="true">↗</span></a>
          <button className="header-cart" type="button" onClick={onOpenCart} aria-label={`Корзина ${cartCount}, открыть корзину`}>
            <span className="cart-label">Корзина</span> <span className="cart-count" aria-hidden="true">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <a className="brand brand-light footer-brand-logo" href="index.html">
            <span className="footer-brand-mark" aria-hidden="true">F</span>
            <span>FORMA<span className="brand-dot">.</span></span>
          </a>
          <p>Обувь на каждый день и для особых случаев.</p>
        </div>
        <nav className="footer-nav" aria-label="Разделы сайта">
          <h2>Разделы</h2>
          <a href="index.html">Главная</a>
          <a href="catalog.html">Каталог</a>
          <a href="index.html#popular">Товары</a>
          <a href="contacts.html">Контакты</a>
        </nav>
        <div className="footer-contacts">
          <h2>Контакты</h2>
          <a href="mailto:hello@forma.store">hello@forma.store</a>
          <a href="tel:+78005553535">8 800 555-35-35</a>
          <p>Ежедневно, 10:00–20:00 МСК</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} FORMA. Учебный проект.</span>
        <span>Все права защищены.</span>
      </div>
    </footer>
  );
}

export function BackToTop() {
  return <a className="back-to-top" href="#top" aria-label="Вернуться к началу страницы">↑</a>;
}
