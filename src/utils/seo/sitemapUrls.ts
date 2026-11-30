import { LANGUAGES, type Lang } from '../../i18n/config.i18n';
import categoriesData from '../../data/categories/categories.data.json';
import productsData from '../../data/products/products.data.json';

const BASE_URL = 'https://sanatos.com';
const langs = Object.keys(LANGUAGES) as Lang[];

export const getAllSitemapUrls = (): string[] => {
  const urls: string[] = [];

  for (const lang of langs) {
    urls.push(`${BASE_URL}/${lang}/`);

    for (const cat of categoriesData.categories) {
      const catSlug = (cat.slug as Record<string, string>)[lang] ?? cat.id;
      urls.push(`${BASE_URL}/${lang}/product_cat/${catSlug}/`);
    }

    const langProducts = productsData.products[lang] ?? productsData.products.es ?? [];
    for (const prod of langProducts) {
      urls.push(`${BASE_URL}/${lang}/product/${prod.slug}/`);
    }
  }

  return Array.from(new Set(urls));
};
