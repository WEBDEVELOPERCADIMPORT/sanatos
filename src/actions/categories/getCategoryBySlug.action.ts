import { defineAction, ActionError } from 'astro:actions';
import { z } from 'astro:schema';
import categoriesData from '../../data/categories/categories.data.json';
import type { CategoryItem } from './getHomeCategories.action';

export interface GetCategoryBySlugResult {
  message: string;
  data: CategoryItem;
}

export const getCategoryBySlug = defineAction({
  input: z.object({
    slug: z.string().min(1, 'El slug de categoría es requerido'),
    lang: z.enum(['es', 'en']).optional(),
  }),
  handler: async ({ slug }): Promise<GetCategoryBySlugResult> => {
    const allCategories = (categoriesData.categories || []) as CategoryItem[];
    const category = allCategories.find(
      (cat) => cat.id === slug || Object.values(cat.slug).includes(slug)
    );

    if (!category) {
      throw new ActionError({
        code: 'NOT_FOUND',
        message: `Categoría no encontrada: ${slug}`,
      });
    }

    return {
      message: 'Categoría obtenida con éxito',
      data: category,
    };
  },
});
