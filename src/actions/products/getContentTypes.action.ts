import { ActionError, defineAction } from 'astro:actions';
import {
  productsService,
  type ContentTypeSchema,
} from '../../services/products.service';

export interface GetContentTypesResult {
  message: string;
  data: ContentTypeSchema[];
}

export const getContentTypes = defineAction({
  handler: async (): Promise<GetContentTypesResult> => {
    try {
      const types = await productsService.getContentTypes();

      return {
        message: 'Tipos de contenido obtenidos con éxito',
        data: types,
      };
    } catch (error) {
      if (error instanceof ActionError) throw error;
      throw new ActionError({
        code: 'INTERNAL_SERVER_ERROR',
        message:
          error instanceof Error
            ? error.message
            : 'Error al obtener los tipos de contenido',
      });
    }
  },
});
