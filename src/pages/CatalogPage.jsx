import React, { useMemo, useState } from 'react';
import { categories, products } from '../data/products';
import { calculateDiscount, formatPrice, getStockStatus } from '../utils/product';
import ProductCard from '../components/ProductCard';

export default function CatalogPage({ onAddToCart }) {
  const [selectedCategories, setSelectedCategories] = useState(categories);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('featured');
  const [compared, setCompared] = useState([]);
  const [filterError, setFilterError] = useState('');

  const filteredProducts = useMemo(() => {
    const min = minPrice === '' ? 0 : Number(minPrice);
    const max = maxPrice === '' ? Number.POSITIVE_INFINITY : Number(maxPrice);
    const query = searchQuery.trim().toLocaleLowerCase('ru-RU').replace(/ё/g, 'е');
    const matching = products.filter((product) => (
      [product.name, product.category, product.color, product.material, product.sizes, product.description]
        .join(' ').toLocaleLowerCase('ru-RU').replace(/ё/g, 'е').includes(query)
      && selectedCategories.includes(product.category)
      && calculateDiscount(product.price, product.discount) >= min
      && calculateDiscount(product.price, product.discount) <= max
    ));
    if (sortOrder === 'price-asc') matching.sort((first, second) => first.price - second.price);
    if (sortOrder === 'price-desc') matching.sort((first, second) => second.price - first.price);
    return matching;
  }, [selectedCategories, minPrice, maxPrice, searchQuery, sortOrder]);

  function toggleCategory(category) {
    setSelectedCategories((current) => current.includes(category)
      ? current.filter((item) => item !== category)
      : [...current, category]);
  }

  function updateCompared(product, checked) {
    if (checked && compared.length >= 4) {
      setFilterError('Можно сравнить не более четырёх товаров.');
      return;
    }
    setFilterError('');
    setCompared((current) => checked
      ? [...current, product.id]
      : current.filter((id) => id !== product.id));
  }

  const comparedProducts = products.filter((product) => compared.includes(product.id));
  const comparisonAttributes = [
    ['Цена', (product) => formatPrice(calculateDiscount(product.price, product.discount))],
    ['Категория', (product) => product.category],
    ['Материалы', (product) => product.material],
    ['Размеры', (product) => product.sizes],
    ['Цвет', (product) => product.color],
    ['Наличие', (product) => getStockStatus(product.stock)],
  ];

  return (
    <>
      <section className="page-intro">
        <h1 id="catalog-title">Каталог<span>.</span></h1>
        <p>Найдите пару по названию или характеристикам, выберите категорию, укажите цену или сравните товары.</p>
      </section>
      <div className="catalog-layout">
        <aside className="catalog-filters">
          <div className="filter-title"><h2>Фильтры</h2><button className="text-button" type="button" onClick={() => { setSelectedCategories(categories); setMinPrice(''); setMaxPrice(''); setSearchQuery(''); setFilterError(''); }}>Сбросить</button></div>
          <fieldset className="filter-group">
            <legend>Категория</legend>
            {categories.map((category) => <label className="check-row" key={category}><input type="checkbox" checked={selectedCategories.includes(category)} onChange={() => toggleCategory(category)} /><span>{category}</span></label>)}
          </fieldset>
          <fieldset className="filter-group price-filter">
            <legend>Цена, ₽</legend>
            <label>От<input type="number" min="0" inputMode="numeric" value={minPrice} onChange={(event) => setMinPrice(event.target.value)} placeholder="0" /></label>
            <label>До<input type="number" min="0" inputMode="numeric" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="Без лимита" /></label>
          </fieldset>
          <div className="filter-note"><span className="status-dot"></span> Бесплатный возврат 14 дней</div>
        </aside>
        <section className="catalog-results" aria-labelledby="catalog-title">
          <div className="catalog-toolbar">
            <p><strong>{filteredProducts.length}</strong> моделей</p>
            <label className="catalog-search">Поиск<input type="search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Название, цвет, материал" /></label>
            <label className="sort-control">Сортировка
              <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                <option value="featured">По популярности</option>
                <option value="price-asc">Сначала дешевле</option>
                <option value="price-desc">Сначала дороже</option>
              </select>
            </label>
          </div>
          <p className="sr-only" aria-live="polite">{filteredProducts.length} товаров найдено</p>
          {filterError && <p className="form-error" role="status">{filterError}</p>}
          {filteredProducts.length > 0 ? (
            <div className="product-grid catalog-grid">
              {filteredProducts.map((product) => <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} compareSelected={compared.includes(product.id)} onCompare={updateCompared} />)}
            </div>
          ) : <p className="empty-state">По запросу и выбранным фильтрам ничего не найдено. Измените поиск или параметры фильтрации.</p>}
        </section>
      </div>
      <section className="comparison content-section" id="comparison">
        <div className="section-heading">
          <div><p className="eyebrow">СРАВНЕНИЕ ТОВАРОВ</p><h2>Сравнить модели<span>.</span></h2></div>
          <button className="text-button" type="button" onClick={() => { setCompared([]); setFilterError(''); }} disabled={compared.length === 0}>Очистить выбор</button>
        </div>
        <p className="comparison-hint" aria-live="polite">{compared.length < 2 ? `Выберите от двух до четырёх моделей в каталоге. Выбрано: ${compared.length}.` : `Сравнение ${compared.length} моделей.`}</p>
        {comparedProducts.length >= 2 && (
          <div className="table-wrap">
            <table className="comparison-table">
              <caption className="sr-only">Сравнение выбранных моделей обуви</caption>
              <thead><tr><th scope="col">Характеристика</th>{comparedProducts.map((product) => <th scope="col" key={product.id}>{product.name}</th>)}</tr></thead>
              <tbody>{comparisonAttributes.map(([label, value]) => <tr key={label}><th scope="row">{label}</th>{comparedProducts.map((product) => <td key={product.id}>{value(product)}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
