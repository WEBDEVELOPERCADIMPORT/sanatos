import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro:schema';
import {
  productsService,
  type ProductItem,
} from '../../services/products.service';

export interface GetProductBySlugResult {
  message: string;
  data: {
    product: ProductItem;
    related: ProductItem[];
  };
}

export const getProductBySlug = defineAction({
  input: z.object({
    slug: z.string().min(1, 'El slug del producto es requerido'),
    lang: z.enum(['es', 'en']).default('es'),
  }),
  handler: async ({ slug, lang }): Promise<GetProductBySlugResult> => {
    try {
      const allProducts = await productsService.getProducts(lang);
      const product = allProducts.find(
        (p) => p.id === slug || p.slug === slug
      );

      if (!product) {
        throw new ActionError({
          code: 'NOT_FOUND',
          message: `Producto no encontrado: ${slug}`,
        });
      }

      const related = allProducts
        .filter(
          (p) =>
            p.id !== product.id &&
            (p.primary_category_id === product.primary_category_id ||
              p.audience === product.audience)
        )
        .slice(0, 3);

      return {
        message: 'Producto obtenido con éxito',
        data: {
          product,
          related,
        },
      };
    } catch (error) {
      if (error instanceof ActionError) throw error;
      throw new ActionError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Error al obtener el producto',
      });
    }
  },
});
