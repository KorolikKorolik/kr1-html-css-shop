import React from 'react';

export default function ContactsPage() {
  return (
    <>
      <section className="page-intro"><p className="eyebrow">FORMA</p><h1>Контакты<span>.</span></h1><p>Телефон, электронная почта и график работы.</p></section>
      <section className="contact-grid content-section">
        <div className="contact-card"><span className="eyebrow">КОНТАКТЫ</span><h2>Связаться с нами</h2><a href="mailto:hello@forma.store">hello@forma.store</a><a href="tel:+78005553535">8 800 555-35-35</a><p>Ежедневно, 10:00–20:00 по Москве</p></div>
        <div className="contact-card contact-card-dark"><span className="eyebrow">ДОСТАВКА И ВОЗВРАТ</span><h2>Условия заказа</h2><p>Доставка по России. Возврат обуви возможен в течение 14 дней при сохранении товарного вида и упаковки.</p><a className="button button-light" href="catalog.html">Открыть каталог <span aria-hidden="true">↗</span></a></div>
      </section>
    </>
  );
}
