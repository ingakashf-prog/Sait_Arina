import { Product, ProductCategory, ProductColor, ProductQuery, ProductType } from "@/types/catalog";

const IMG = "/products/placeholder.svg";

const COLORS: Record<ProductColor, string> = {
  navy: "Тёмно‑синий",
  black: "Чёрный",
  white: "Белый"
};

const TYPES: Record<ProductType, string> = {
  tshirt: "Футболки",
  shorts: "Шорты",
  skort: "Юбки‑шорты",
  jacket: "Куртки"
};

const CATEGORIES: Record<ProductCategory, string> = {
  girls: "Девочки",
  boys: "Мальчики",
  accessories: "Аксессуары"
};

export const taxonomy = {
  colors: COLORS,
  types: TYPES,
  categories: CATEGORIES,
  sizes: ["116", "122", "128", "134", "140", "146", "152", "158", "164"]
} as const;

export const products: Product[] = [
  {
    id: "p-1001",
    slug: "tshirt-classic-navy-g",
    name: "Футболка базовая «Классика»",
    category: "girls",
    type: "tshirt",
    color: "navy",
    sizes: ["122", "128", "134", "140", "146", "152"],
    price: 790,
    popularity: 92,
    images: [{ src: IMG, alt: "Футболка тёмно‑синяя" }],
    description: "Плотный хлопок, ровные швы, держит форму после стирки.",
    details: ["Хлопок 95% / эластан 5%", "Стирка 30°C", "Посадка regular"]
  },
  {
    id: "p-1002",
    slug: "tshirt-classic-white-g",
    name: "Футболка базовая «Классика»",
    category: "girls",
    type: "tshirt",
    color: "white",
    sizes: ["122", "128", "134", "140", "146", "152", "158"],
    price: 790,
    popularity: 88,
    images: [{ src: IMG, alt: "Футболка белая" }],
    description: "Белая база для школьного образа: комфортная и не просвечивает.",
    details: ["Хлопок 95% / эластан 5%", "Стирка 30°C", "Посадка regular"]
  },
  {
    id: "p-1003",
    slug: "shorts-everyday-navy-b",
    name: "Шорты «Everyday»",
    category: "boys",
    type: "shorts",
    color: "navy",
    sizes: ["116", "122", "128", "134", "140", "146"],
    price: 1090,
    popularity: 74,
    images: [{ src: IMG, alt: "Шорты тёмно‑синие" }],
    description: "Лёгкая ткань, комфортная талия, аккуратная длина.",
    details: ["Полиэстер 65% / вискоза 35%", "Гладить на низкой температуре"]
  },
  {
    id: "p-1004",
    slug: "shorts-everyday-black-b",
    name: "Шорты «Everyday»",
    category: "boys",
    type: "shorts",
    color: "black",
    sizes: ["116", "122", "128", "134", "140", "146", "152"],
    price: 1090,
    popularity: 70,
    images: [{ src: IMG, alt: "Шорты чёрные" }],
    description: "Универсальный чёрный цвет: подходит к любому верху.",
    details: ["Полиэстер 65% / вискоза 35%", "Скрытая регулировка талии"]
  },
  {
    id: "p-1005",
    slug: "skort-smart-navy-g",
    name: "Юбка‑шорты «Smart»",
    category: "girls",
    type: "skort",
    color: "navy",
    sizes: ["122", "128", "134", "140", "146", "152", "158", "164"],
    price: 1490,
    popularity: 96,
    images: [{ src: IMG, alt: "Юбка‑шорты тёмно‑синие" }],
    description: "Смотрится как юбка, но внутри шорты — удобно для активного дня.",
    details: ["Эластичная талия", "Подклад‑шорты", "Ткань держит форму"]
  },
  {
    id: "p-1006",
    slug: "skort-smart-black-g",
    name: "Юбка‑шорты «Smart»",
    category: "girls",
    type: "skort",
    color: "black",
    sizes: ["122", "128", "134", "140", "146", "152", "158"],
    price: 1490,
    popularity: 84,
    images: [{ src: IMG, alt: "Юбка‑шорты чёрные" }],
    description: "Аккуратная линия талии и мягкая ткань — без лишних складок.",
    details: ["Эластичная талия", "Удобная длина", "Стирка 30°C"]
  },
  {
    id: "p-1007",
    slug: "jacket-city-navy-unisex",
    name: "Куртка «City»",
    category: "boys",
    type: "jacket",
    color: "navy",
    sizes: ["128", "134", "140", "146", "152", "158", "164"],
    price: 3990,
    popularity: 77,
    images: [{ src: IMG, alt: "Куртка тёмно‑синяя" }],
    description: "Лёгкая утеплённая куртка для школы и прогулок.",
    details: ["Водоотталкивающая пропитка", "Капюшон", "Молния + планка"]
  },
  {
    id: "p-1008",
    slug: "jacket-city-black-unisex",
    name: "Куртка «City»",
    category: "girls",
    type: "jacket",
    color: "black",
    sizes: ["128", "134", "140", "146", "152", "158", "164"],
    price: 3990,
    popularity: 81,
    images: [{ src: IMG, alt: "Куртка чёрная" }],
    description: "Чёрная куртка — строгая и практичная, легко комбинируется.",
    details: ["Водоотталкивающая пропитка", "Утеплитель", "Карман на молнии"]
  },
  {
    id: "p-1009",
    slug: "tshirt-logo-white-b",
    name: "Футболка «База»",
    category: "boys",
    type: "tshirt",
    color: "white",
    sizes: ["116", "122", "128", "134", "140", "146", "152"],
    price: 690,
    popularity: 69,
    images: [{ src: IMG, alt: "Футболка белая для мальчиков" }],
    description: "Белая футболка для школьной формы: гладкая, приятная к телу.",
    details: ["Хлопок 100%", "Плотность 180 г/м²", "Нейтральный крой"]
  },
  {
    id: "p-1010",
    slug: "shorts-sport-navy-b",
    name: "Шорты «Sport»",
    category: "boys",
    type: "shorts",
    color: "navy",
    sizes: ["128", "134", "140", "146", "152", "158"],
    price: 990,
    popularity: 62,
    images: [{ src: IMG, alt: "Шорты спортивные тёмно‑синие" }],
    description: "Для физкультуры и кружков: мягкая талия и свобода движений.",
    details: ["Трикотаж", "Шнурок", "Карманы"]
  },
  {
    id: "p-1011",
    slug: "skort-daily-navy-g",
    name: "Юбка‑шорты «Daily»",
    category: "girls",
    type: "skort",
    color: "navy",
    sizes: ["116", "122", "128", "134", "140", "146"],
    price: 1290,
    popularity: 71,
    images: [{ src: IMG, alt: "Юбка‑шорты Daily тёмно‑синие" }],
    description: "Лёгкая модель на каждый день, не стесняет движения.",
    details: ["Мягкая резинка", "Ткань не мнётся", "Уход: 30°C"]
  },
  {
    id: "p-1012",
    slug: "accessory-collar-white",
    name: "Воротничок съёмный",
    category: "accessories",
    type: "tshirt",
    color: "white",
    sizes: ["onesize"],
    price: 390,
    popularity: 58,
    images: [{ src: IMG, alt: "Воротничок белый" }],
    description: "Акцент к школьному образу — легко снять и постирать.",
    details: ["One size", "Белый", "Лёгкий уход"]
  }
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id) ?? null;
}

export function getPopularProducts(limit = 6) {
  return [...products].sort((a, b) => b.popularity - a.popularity).slice(0, limit);
}

export function queryProducts(query: ProductQuery) {
  let list = [...products];

  if (query.category) list = list.filter((p) => p.category === query.category);
  if (query.color) list = list.filter((p) => p.color === query.color);
  if (query.type) list = list.filter((p) => p.type === query.type);
  if (query.size) list = list.filter((p) => p.sizes.includes(query.size!));

  const sort = query.sort ?? "popular";
  if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
  if (sort === "popular") list.sort((a, b) => b.popularity - a.popularity);

  return list;
}

