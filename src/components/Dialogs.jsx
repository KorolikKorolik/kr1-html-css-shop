import React, { useEffect, useRef } from 'react';
import { calculateDiscount, formatPrice, getSizeOptions } from '../utils/product';
import { ProductImage } from './ProductCard';

export function AddToCartDialog({ product, onClose, onAdd }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (product && dialog && !dialog.open) dialog.showModal();
    if (!product && dialog?.open) dialog.close();
  }, [product]);

  function submitAdd(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onAdd(product, formData.get('size'));
    event.currentTarget.reset();
    onClose();
  }

  return (
    <dialog className="store-dialog add-dialog" ref={dialogRef} onClose={onClose} aria-labelledby="add-title">
      <button className="dialog-close" type="button" onClick={onClose} aria-label="Закрыть">×</button>
      <p className="eyebrow">ВЫБРАТЬ РАЗМЕР</p>
      <h2 id="add-title">{product?.name}</h2>
      <p className="dialog-intro">Укажите размер, чтобы добавить пару в корзину.</p>
      <form className="store-form" onSubmit={submitAdd}>
        <label>Размер
          <select name="size" defaultValue="" required>
            <option value="">Выберите размер</option>
            {product && getSizeOptions(product.sizes).map((size) => <option key={size} value={size}>{size}</option>)}
          </select>
        </label>
        <button className="button button-dark" type="submit">Добавить в корзину <span aria-hidden="true">+</span></button>
      </form>
    </dialog>
  );
}

export function CartDialog({ open, items, onClose, onChangeQuantity, onRemove, onCheckout }) {
  const dialogRef = useRef(null);
  const total = items.reduce((sum, item) => (
    sum + calculateDiscount(item.product.price, item.product.discount) * item.quantity
  ), 0);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
    if (!open && dialog?.open) dialog.close();
  }, [open]);

  return (
    <dialog className="store-dialog cart-dialog" ref={dialogRef} onClose={onClose} aria-labelledby="cart-title">
      <button className="dialog-close" type="button" onClick={onClose} aria-label="Закрыть корзину">×</button>
      <p className="eyebrow">ВАША ПОКУПКА</p>
      <h2 id="cart-title">Корзина<span>.</span></h2>
      {items.length === 0 ? (
        <p className="cart-empty">Пока здесь пусто. Выберите пару в каталоге.</p>
      ) : (
        <>
          <ul className="cart-items">
            {items.map(({ product, size, quantity }) => (
              <li className="cart-item" key={`${product.id}-${size}`}>
                <div className="cart-item-image"><ProductImage product={product} /></div>
                <div className="cart-item-info">
                  <a href={`product.html?id=${product.id}`} onClick={onClose}>{product.name}</a>
                  <span>Размер: {size}</span>
                  <strong>{formatPrice(calculateDiscount(product.price, product.discount))}</strong>
                  <div className="quantity-control">
                    <button type="button" onClick={() => onChangeQuantity(product, size, quantity - 1)} aria-label={`Уменьшить количество: ${product.name}`}>−</button>
                    <span><span className="sr-only">Количество: </span>{quantity}</span>
                    <button type="button" onClick={() => onChangeQuantity(product, size, quantity + 1)} disabled={quantity >= product.stock} aria-label={`Увеличить количество: ${product.name}`}>+</button>
                    <button className="remove-item" type="button" onClick={() => onRemove(product, size)}>Удалить</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-total"><span>Итого</span><strong>{formatPrice(total)}</strong></div>
          <p className="cart-note">Демонстрационный магазин: оплата и доставка не подключены.</p>
          <button className="button button-dark cart-checkout" type="button" onClick={onCheckout}>Оформить заказ</button>
        </>
      )}
    </dialog>
  );
}
