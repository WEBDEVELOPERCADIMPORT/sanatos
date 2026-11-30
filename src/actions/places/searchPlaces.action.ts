import { defineAction } from 'astro:actions';
import { z } from 'astro:schema';
import placesData from '../../data/places/places.json';

export interface PlaceItem {
  id: string;
  name: string;
  address: string;
  zipCode: string;
}

export interface SearchPlacesResult {
  message: string;
  data: PlaceItem[];
}

export const searchPlaces = defineAction({
  input: z.object({
    query: z.string().optional(),
  }),
  handler: async ({ query }): Promise<SearchPlacesResult> => {
    const allPlaces = (placesData.places || []) as PlaceItem[];
    const trimmed = (query ?? '').trim().toLowerCase();

    if (!trimmed) {
      return {
        message: 'Lugares obtenidos con éxito',
        data: allPlaces,
      };
    }

    const filtered = allPlaces.filter(
      (place) =>
        place.zipCode.toLowerCase().includes(trimmed) ||
        place.name.toLowerCase().includes(trimmed) ||
        place.address.toLowerCase().includes(trimmed)
    );

    return {
      message: 'Búsqueda de lugares completada',
      data: filtered,
    };
  },
});
