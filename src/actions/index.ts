import { getHomeCategories } from './categories/getHomeCategories.action';
import { getCategoryBySlug } from './categories/getCategoryBySlug.action';
import { getProducts } from './products/getProducts.action';
import { getProductById } from './products/getProductById.action';
import { getProductsByCategory } from './products/getProductsByCategory.action';
import { getProductBySlug } from './products/getProductBySlug.action';
import { getContentTypes } from './products/getContentTypes.action';
import { searchPlaces } from './places/searchPlaces.action';
import { getReviews } from './reviews/getReviews.action';

export const server = {
  getHomeCategories,
  getCategoryBySlug,
  getProducts,
  getProductById,
  getProductsByCategory,
  getProductBySlug,
  getContentTypes,
  searchPlaces,
  getReviews,
};
