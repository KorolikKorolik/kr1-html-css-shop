export const imageFiles = {
  sneakers: 'city-run',
  courtShoes: 'court-low',
  trailBoots: 'trail-boots',
  loafers: 'color-mix',
  sandals: 'floral-heels',
  runningShoes: 'pace',
  ankleBoots: 'trail-boots',
  heels: 'air-low',
  slipOns: 'court-white',
  redSneakers: 'red-line',
  leatherShoes: 'color-mix',
  everydayShoes: 'air-low',
};

export const products = [
  { id: 1, name: 'Кроссовки City Run', category: 'Кроссовки', price: 8990, oldPrice: 10990, discount: 18, stock: 18, sizes: '36–45', material: 'Текстиль, резина', color: 'Серый', image: imageFiles.sneakers, alt: 'Светлые городские кроссовки на контрастной подошве', description: 'Лёгкие городские кроссовки с амортизирующей подошвой для ежедневных прогулок.' },
  { id: 2, name: 'Кеды Court Low', category: 'Кеды', price: 7490, oldPrice: null, discount: 0, stock: 7, sizes: '36–44', material: 'Натуральная кожа, резина', color: 'Коричневый', image: imageFiles.courtShoes, alt: 'Коричневые низкие кеды с контрастной подошвой', description: 'Лаконичные кеды из кожи с мягкой стелькой и гибкой резиновой подошвой.' },
  { id: 3, name: 'Ботинки Trail', category: 'Ботинки', price: 12990, oldPrice: 14990, discount: 13, stock: 12, sizes: '37–45', material: 'Натуральная кожа, резина', color: 'Коричневый', image: imageFiles.trailBoots, alt: 'Коричневые ботинки на прочной подошве', description: 'Практичные ботинки с плотной шнуровкой и рельефной подошвой для прохладной погоды.' },
  { id: 4, name: 'Кеды Color Mix', category: 'Кеды', price: 9990, oldPrice: null, discount: 0, stock: 0, sizes: '36–42', material: 'Текстиль, резина', color: 'Разноцветный', image: imageFiles.loafers, alt: 'Несколько моделей кед в разных цветах', description: 'Кеды с выразительными цветовыми акцентами и гибкой подошвой для повседневных образов.' },
  { id: 5, name: 'Туфли Floral', category: 'Туфли', price: 6490, oldPrice: null, discount: 0, stock: 5, sizes: '36–41', material: 'Натуральная кожа', color: 'Синий принт', image: imageFiles.sandals, alt: 'Туфли на каблуке с ярким цветочным принтом', description: 'Элегантные туфли на каблуке с ярким принтом и заострённым носком.' },
  { id: 6, name: 'Кроссовки Pace', category: 'Кроссовки', price: 7990, oldPrice: 9490, discount: 16, stock: 9, sizes: '36–45', material: 'Текстиль, резина', color: 'Красный и чёрный', image: imageFiles.runningShoes, alt: 'Пара красно-чёрных спортивных кроссовок', description: 'Лёгкие кроссовки с контрастными деталями для прогулок и активного городского ритма.' },
  { id: 7, name: 'Ботинки City Mid', category: 'Ботинки', price: 11990, oldPrice: null, discount: 0, stock: 3, sizes: '36–41', material: 'Натуральная кожа, резина', color: 'Коричневый', image: imageFiles.ankleBoots, alt: 'Коричневые кожаные ботинки на шнуровке', description: 'Кожаные ботинки на шнуровке с устойчивой подошвой для прохладной погоды.' },
  { id: 8, name: 'Кроссовки Air Low', category: 'Кроссовки', price: 10990, oldPrice: 12990, discount: 15, stock: 6, sizes: '36–45', material: 'Натуральная кожа, резина', color: 'Белый', image: imageFiles.heels, alt: 'Белые кожаные кроссовки на повседневной подошве', description: 'Классические белые кроссовки из кожи с мягкой стелькой и прочной подошвой.' },
  { id: 9, name: 'Кроссовки Court White', category: 'Кроссовки', price: 5990, oldPrice: null, discount: 0, stock: 11, sizes: '36–44', material: 'Искусственная кожа, резина', color: 'Белый', image: imageFiles.slipOns, alt: 'Белые низкие кроссовки с перфорацией', description: 'Лаконичные низкие кроссовки с перфорацией и гибкой подошвой на каждый день.' },
  { id: 10, name: 'Кеды Red Line', category: 'Кеды', price: 7290, oldPrice: 8990, discount: 19, stock: 4, sizes: '36–44', material: 'Текстиль, резина', color: 'Красный', image: imageFiles.redSneakers, alt: 'Яркие красные кеды с белой подошвой', description: 'Яркие кеды из прочного текстиля с контрастной подошвой и классической шнуровкой.' },
  { id: 11, name: 'Кеды Heritage', category: 'Кеды', price: 11490, oldPrice: null, discount: 0, stock: 14, sizes: '39–45', material: 'Текстиль, резина', color: 'Разноцветный', image: imageFiles.leatherShoes, alt: 'Кеды разных цветов с контрастными деталями', description: 'Удобные кеды с контрастными цветовыми акцентами и прочной подошвой.' },
  { id: 12, name: 'Кроссовки Everyday', category: 'Кроссовки', price: 6990, oldPrice: null, discount: 0, stock: 0, sizes: '36–45', material: 'Натуральная кожа, резина', color: 'Белый', image: imageFiles.everydayShoes, alt: 'Белые кожаные кроссовки на толстой подошве', description: 'Комфортные белые кроссовки из кожи с мягкой внутренней отделкой.' },
];

export const categories = [...new Set(products.map((product) => product.category))];
