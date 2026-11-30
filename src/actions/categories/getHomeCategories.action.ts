import { defineAction } from 'astro:actions';
import categoriesData from '../../data/categories/categories.data.json';

export interface CategoryItem {
  id: string;
  slug: Record<string, string>;
  showInHomeGrid: boolean;
  hasBanner: boolean;
  themeColor: string;
  bannerImage: string;
  cardImage: string;
  name: Record<string, string>;
  subtitle: Record<string, string>;
}

export interface GetHomeCategoriesResult {
  message: string;
  data: CategoryItem[];
}

export const getHomeCategories = defineAction({
  handler: async (): Promise<GetHomeCategoriesResult> => {
    const allCategories = (categoriesData.categories || []) as CategoryItem[];
    const homeCategories = allCategories.filter((cat) => cat.showInHomeGrid);

    return {
      message: 'Categorías principales obtenidas con éxito',
      data: homeCategories,
    };
  },
});
