import { NextResponse } from "next/server";
import { queryProducts, taxonomy } from "@/data/products";
import type { ProductColor, ProductType, ProductCategory, ProductQuery } from "@/types/catalog";

const isColor = (v: string): v is ProductColor => v === "navy" || v === "black" || v === "white";
const isType = (v: string): v is ProductType => v === "tshirt" || v === "shorts" || v === "skort" || v === "jacket";
const isCategory = (v: string): v is ProductCategory => v === "girls" || v === "boys" || v === "accessories";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q: ProductQuery = {};

  const category = searchParams.get("category");
  const size = searchParams.get("size");
  const color = searchParams.get("color");
  const type = searchParams.get("type");
  const sort = searchParams.get("sort");

  if (category && isCategory(category)) q.category = category;
  if (color && isColor(color)) q.color = color;
  if (type && isType(type)) q.type = type;
  if (size && (taxonomy.sizes.includes(size as never) || size === "onesize")) q.size = size;
  if (sort === "price_asc" || sort === "price_desc" || sort === "popular") q.sort = sort;

  return NextResponse.json({
    items: queryProducts(q),
    query: q
  });
}

