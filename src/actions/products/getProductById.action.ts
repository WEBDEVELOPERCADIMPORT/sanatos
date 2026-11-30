import { ActionError, defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import {
  productsService,
  type ProductItem,
} from '../../services/products.service';

export interface GetProductByIdResult {
  message: string;
  data: ProductItem;
}

export const getProductById = defineAction({
  input: z.object({
    itemId: z.string().min(1, 'El ID del producto es requerido'),
    lang: z.enum(['es', 'en']).default('es'),
  }),
  handler: async ({ itemId, lang }): Promise<GetProductByIdResult> => {
    try {
      const product = await productsService.getProductById(lang, itemId);

      if (!product) {
        throw new ActionError({
          code: 'NOT_FOUND',
          message: `Producto no encontrado con ID: ${itemId}`,
        });
      }

      return {
        message: 'Producto obtenido con éxito',
        data: product,
      };
    } catch (error) {
      if (error instanceof ActionError) throw error;
      throw new ActionError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Error al obtener el producto por ID',
      });
    }
  },
});
