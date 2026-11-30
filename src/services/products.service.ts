import type { Lang } from '../i18n/config.i18n';
import { BackendApiError, backendFetch, type QueryParams } from './api.client';

export interface ProductFilters {
  age: string[];
  symptoms: string[];
  format: string;
  flavor: string[];
  relief_type: string[];
}

export interface ProductHighlights {
  headline: string;
  bullets: string[];
}

export interface ProductItem {
  id: string;
  slug: string;
  primary_category_id: string;
  category_ids: string[];
  audience: 'adults' | 'kids';
  image: string;
  amazon_url: string;
  vas_al_super_url: string;
  name: string;
  short_description: string;
  highlights: ProductHighlights;
  uses: string[];
  active_ingredients: string[];
  directions: string[];
  warnings: string[];
  filters: ProductFilters;
}

export interface ApiContentItem<T> {
  id: string;
  data: T;
  createdAt: string;
  updatedAt: string;
}

export interface ApiListResponse<T> {
  status: string;
  message: string;
  website: {
    id: string;
    name: string;
    domain: string;
  };
  contentType: {
    id: string;
    name: string;
    slug: string;
    description: string | null;
  };
  filtersApplied?: Record<string, string>;
  items: ApiContentItem<T>[];
}

export interface ApiSingleItemResponse<T> {
  status: string;
  message: string;
  data: ApiContentItem<T>;
}

export interface ContentTypeSchema {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  fieldsCount: number;
  itemsCount: number;
}

export interface ApiContentTypesResponse {
  status: string;
  message: string;
  website: {
    id: string;
    name: string;
    domain: string;
  };
  data: ContentTypeSchema[];
  count: number;
}

const CONTENT_TYPE_BY_LANG: Record<Lang, string> = {
  en: 'products-en',
  es: 'products-es',
};

function resolveProductsContentType(lang: Lang): string {
  return CONTENT_TYPE_BY_LANG[lang] ?? CONTENT_TYPE_BY_LANG.es;
}

export const productsService = {
  /**
   * Lista los productos publicados para el idioma indicado, con filtros dinámicos opcionales.
   * GET /api/v1/content/products-{lang}?key=value
   */
  async getProducts(lang: Lang, filters?: QueryParams): Promise<ProductItem[]> {
    const contentType = resolveProductsContentType(lang);
    const response = await backendFetch<ApiListResponse<ProductItem>>(
      `content/${contentType}`,
      filters
    );

    return (response.items ?? []).map((item) => item.data);
  },

  /**
   * Obtiene un producto individual por su ID interno de registro en el CMS.
   * GET /api/v1/content/products-{lang}/:itemId
   */
  async getProductById(lang: Lang, itemId: string): Promise<ProductItem | null> {
    const contentType = resolveProductsContentType(lang);

    try {
      const response = await backendFetch<ApiSingleItemResponse<ProductItem>>(
        `content/${contentType}/${encodeURIComponent(itemId)}`
      );

      return response.data?.data ?? null;
    } catch (error) {
      if (error instanceof BackendApiError && error.status === 404) {
        return null;
      }
      throw error;
    }
  },

  /**
   * Lista todos los esquemas de tipos de contenido disponibles en el backend central.
   * GET /api/v1/content/types
   */
  async getContentTypes(): Promise<ContentTypeSchema[]> {
    const response = await backendFetch<ApiContentTypesResponse>('content/types');
    return response.data ?? [];
  },
};
