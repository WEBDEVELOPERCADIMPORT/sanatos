import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import {
  productsService,
  type ProductFilters,
  type ProductHighlights,
  type ProductItem,
} from '../../services/products.service';

export type { ProductFilters, ProductHighlights, ProductItem };

export interface DynamicFacets {
  age: string[];
  symptoms: string[];
  format: string[];
  flavor: string[];
  reliefType: string[];
}

export interface GetProductsByCategoryResult {
  message: string;
  data: {
    products: ProductItem[];
    facets: DynamicFacets;
  };
}

export const getProductsByCategory = defineAction({
  input: z.object({
    categoryId: z.string().min(1, 'El ID de categoría es requerido'),
    lang: z.enum(['es', 'en']).default('es'),
  }),
  handler: async ({ categoryId, lang }): Promise<GetProductsByCategoryResult> => {
    try {
      const allProducts = await productsService.getProducts(lang);
      const filtered = allProducts.filter((p) =>
        p.category_ids?.includes(categoryId)
      );

      const ageSet = new Set<string>();
      const symptomsSet = new Set<string>();
      const formatSet = new Set<string>();
      const flavorSet = new Set<string>();
      const reliefSet = new Set<string>();

      for (const p of filtered) {
        p.filters?.age?.forEach((a) => ageSet.add(a));
        p.filters?.symptoms?.forEach((s) => symptomsSet.add(s));
        if (p.filters?.format) formatSet.add(p.filters.format);
        p.filters?.flavor?.forEach((f) => flavorSet.add(f));
        p.filters?.relief_type?.forEach((r) => reliefSet.add(r));
      }

      const facets: DynamicFacets = {
        age: Array.from(ageSet).sort(),
        symptoms: Array.from(symptomsSet).sort(),
        format: Array.from(formatSet).sort(),
        flavor: Array.from(flavorSet).sort(),
        reliefType: Array.from(reliefSet).sort(),
      };

      return {
        message: 'Productos obtenidos con éxito',
        data: {
          products: filtered,
          facets,
        },
      };
    } catch (error) {
      if (error instanceof ActionError) throw error;
      throw new ActionError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Error al obtener productos por categoría',
      });
    }
  },
});
