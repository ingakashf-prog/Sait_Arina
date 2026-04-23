import Link from "next/link";
import { CategoryCard } from "@/components/home/CategoryCard";
import { ProductCard } from "@/components/products/ProductCard";
import { getPopularProducts } from "@/data/products";

export default function HomePage() {
  const popular = getPopularProducts(6);

  return (
    <div>
      <section className="border-b border-ink-100">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-3 py-1 text-xs font-semibold text-ink-700">
                Коллекция к школе • Новороссийск
              </p>
              <h1 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink-950 sm:text-5xl">
                Школьная форма «Арина» — минималистично, аккуратно, на каждый день
              </h1>
              <p className="mt-4 max-w-xl text-pretty text-base leading-7 text-ink-700">
                Подберите комплект за пару минут: базовые цвета (тёмно‑синий, чёрный, белый), понятные размеры, удобная посадка.
                Корзина и оформление заказа работают на мок‑данных — дальше легко подключить CMS/БД.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/catalog"
                  className="inline-flex items-center justify-center rounded-xl bg-ink-950 px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-ink-900"
                >
                  Перейти в каталог
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center rounded-xl border border-ink-200 bg-white px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-ink-50"
                >
                  О магазине
                </Link>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-2xl border border-ink-100 bg-white p-4">
                  <dt className="text-xs font-semibold text-ink-500">Качество</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-950">Проверенные ткани</dd>
                </div>
                <div className="rounded-2xl border border-ink-100 bg-white p-4">
                  <dt className="text-xs font-semibold text-ink-500">Доставка</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-950">Курьер / самовывоз</dd>
                </div>
                <div className="rounded-2xl border border-ink-100 bg-white p-4">
                  <dt className="text-xs font-semibold text-ink-500">Возврат</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-950">7 дней</dd>
                </div>
                <div className="rounded-2xl border border-ink-100 bg-white p-4">
                  <dt className="text-xs font-semibold text-ink-500">Оплата</dt>
                  <dd className="mt-1 text-sm font-semibold text-ink-950">При получении</dd>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl border border-ink-100 bg-gradient-to-b from-ink-50 to-white p-6 shadow-soft">
              <div className="rounded-2xl border border-ink-100 bg-white p-5">
                <p className="text-xs font-semibold text-ink-500">Акция</p>
                <p className="mt-1 text-lg font-semibold tracking-tight text-ink-950">Собери базовый комплект</p>
                <p className="mt-2 text-sm leading-6 text-ink-700">
                  Футболка + низ + верхняя одежда. Подберите цвет и размер, а дальше — оформите заказ.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link
                    href="/catalog?category=girls"
                    className="rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-semibold text-ink-950 hover:bg-ink-50"
                  >
                    Для девочек
                  </Link>
                  <Link
                    href="/catalog?category=boys"
                    className="rounded-xl border border-ink-200 bg-white px-4 py-3 text-sm font-semibold text-ink-950 hover:bg-ink-50"
                  >
                    Для мальчиков
                  </Link>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <CategoryCard
                  title="Девочки"
                  description="Футболки, юбки‑шорты, куртки"
                  href="/catalog?category=girls"
                />
                <CategoryCard
                  title="Мальчики"
                  description="Футболки, шорты, куртки"
                  href="/catalog?category=boys"
                />
                <CategoryCard
                  title="Аксессуары"
                  description="Белые базовые элементы"
                  href="/catalog?category=accessories"
                />
                <CategoryCard title="Каталог" description="Все товары и фильтры" href="/catalog" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto w-full max-w-6xl px-4 py-12">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-ink-950 sm:text-2xl">Популярные товары</h2>
              <p className="mt-2 text-sm text-ink-700">Подборка на основе мок‑популярности.</p>
            </div>
            <Link href="/catalog" className="text-sm font-semibold text-ink-950 hover:text-ink-700">
              Весь каталог
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

