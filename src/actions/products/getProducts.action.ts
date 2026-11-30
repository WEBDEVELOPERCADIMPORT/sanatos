import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import {
  productsService,
  type ProductItem,
} from '../../services/products.service';

export interface GetProductsResult {
  message: string;
  data: ProductItem[];
}

export const getProducts = defineAction({
  input: z.object({
    lang: z.enum(['es', 'en']).default('es'),
    filters: z
      .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
      .optional(),
  }),
  handler: async ({ lang, filters }): Promise<GetProductsResult> => {
    try {
      const products = await productsService.getProducts(lang, filters);

      return {
        message: 'Productos obtenidos con éxito',
        data: products,
      };
    } catch (error) {
      if (error instanceof ActionError) throw error;
      throw new ActionError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Error al obtener los productos',
      });
    }
  },
});
