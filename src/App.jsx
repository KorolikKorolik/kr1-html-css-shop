import React, { useEffect, useRef, useState } from 'react';
import { products } from './data/products';
import { calculateDiscount, createShortDescription, formatPrice, getSizeOptions, getStockStatus } from './utils/product';
import { cartStorageKey, readCart, readReviews, reviewsStorageKey } from './utils/storage';
import { BackToTop, Footer, Header } from './components/Layout';
import { AddToCartDialog, CartDialog } from './components/Dialogs';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ProductPage from './pages/ProductPage';
import ContactsPage from './pages/ContactsPage';

function logProductHelpers() {
  console.group('FORMA · результаты функций карточки обуви');
  products.forEach((product) => {
    console.log({
      product: product.name,
      price: formatPrice(product.price),
      discountedPrice: formatPrice(calculateDiscount(product.price, product.discount)),
      stockStatus: getStockStatus(product.stock),
      shortDescription: createShortDescription(product.description),
    });
  });
  console.groupEnd();
}

export default function App() {
  const path = window.location.pathname;
  const page = path.endsWith('catalog.html') ? 'catalog'
    : path.endsWith('product.html') ? 'product'
      : path.endsWith('contacts.html') ? 'contacts'
        : 'home';
  const [cart, setCart] = useState(readCart);
  const [reviews, setReviews] = useState(readReviews);
  const [cartProduct, setCartProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const helpersLogged = useRef(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(cartStorageKey, JSON.stringify(cart));
    } catch (error) {
      console.error('Не удалось сохранить корзину в localStorage.', error);
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(reviewsStorageKey, JSON.stringify(reviews));
    } catch (error) {
      console.error('Не удалось сохранить отзывы в localStorage.', error);
    }
  }, [reviews]);

  useEffect(() => {
    if (!helpersLogged.current) {
      logProductHelpers();
      helpersLogged.current = true;
    }
  }, []);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartItems = cart.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.productId),
  })).filter((item) => item.product);

  function openAddToCart(product) {
    setNotice('');
    setCartProduct(product);
  }

  function addToCart(product, size) {
    if (!product || !getSizeOptions(product.sizes).includes(size)) {
      setNotice('Выберите размер из доступных.');
      return;
    }
    const existing = cart.find((item) => item.productId === product.id && item.size === size);
    if (existing && existing.quantity >= product.stock) {
      setNotice(`Для модели «${product.name}» больше нет пар этого размера.`);
      return;
    }
    setCart((current) => {
      const currentItem = current.find((item) => item.productId === product.id && item.size === size);
      if (currentItem) {
        return current.map((item) => (
          item.productId === product.id && item.size === size
            ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
            : item
        ));
      }
      return [...current, { productId: product.id, size, quantity: 1 }];
    });
    setNotice(`${product.name} добавлены в корзину.`);
  }

  function changeCartQuantity(product, size, quantity) {
    if (quantity > product.stock) return;
    setCart((current) => current.map((item) => (
      item.productId === product.id && item.size === size
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    )));
  }

  function removeCartItem(product, size) {
    setCart((current) => current.filter((item) => (
      item.productId !== product.id || item.size !== size
    )));
  }

  function checkout() {
    if (cart.length === 0) return;
    setCart([]);
    setCartOpen(false);
    setNotice('Заказ собран в демонстрационном режиме. Оплата не подключена.');
  }

  function submitReview(product, review) {
    const entry = {
      ...review,
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      date: new Intl.DateTimeFormat('ru-RU').format(new Date()),
    };
    setReviews((current) => ({
      ...current,
      [product.id]: [entry, ...(current[product.id] || [])],
    }));
    setNotice('Отзыв сохранён на этом устройстве. Спасибо!');
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <div id="top"><Header page={page} cartCount={cartCount} onOpenCart={() => { setNotice(''); setCartOpen(true); }} /></div>
      <main id="main-content" className={`page page-${page}`}>
        {page === 'home' && <HomePage onAddToCart={openAddToCart} />}
        {page === 'catalog' && <CatalogPage onAddToCart={openAddToCart} />}
        {page === 'product' && <ProductPage onAddToCart={openAddToCart} reviews={reviews} onReviewSubmit={submitReview} />}
        {page === 'contacts' && <ContactsPage />}
      </main>
      <Footer />
      <BackToTop />
      <AddToCartDialog product={cartProduct} onClose={() => setCartProduct(null)} onAdd={addToCart} />
      <CartDialog
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeCartQuantity}
        onRemove={removeCartItem}
        onCheckout={checkout}
      />
      {notice && <p className="success-toast" role="status">{notice}</p>}
    </>
  );
}
