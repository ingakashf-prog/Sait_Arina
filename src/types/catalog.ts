export type ProductColor = "navy" | "black" | "white";
export type ProductType = "tshirt" | "shorts" | "skort" | "jacket";
export type ProductCategory = "girls" | "boys" | "accessories";

export type MoneyRUB = number;

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  type: ProductType;
  color: ProductColor;
  sizes: string[];
  price: MoneyRUB;
  popularity: number;
  images: { src: string; alt: string }[];
  description: string;
  details: string[];
};

export type ProductQuery = {
  category?: ProductCategory;
  size?: string;
  color?: ProductColor;
  type?: ProductType;
  sort?: "price_asc" | "price_desc" | "popular";
};

