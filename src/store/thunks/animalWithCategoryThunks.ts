import { createAsyncThunk } from "@reduxjs/toolkit";

import type { AnimalWithCategory } from "../../interfaces/animal-with-category.interface";

import { get, create, remove } from "../../services/apiClient";

const ANIMALS_WITH_CATEGORIES_URL = "animals_with_categories";

interface AnimalWithCategoryApiResponse {
  id: string;
  resource: string;
  data: {
    animal_id: string;
    category_id: string;
  };
  createdAt: string;
  updatedAt: string;
}

const mapAnimalWithCategory = (
  relation: AnimalWithCategoryApiResponse,
): AnimalWithCategory => ({
  id: relation.id,
  animal_id: relation.data.animal_id,
  category_id: relation.data.category_id,
});

export const getAnimalWithCategories = createAsyncThunk<AnimalWithCategory[]>(
  "animalWithCategories/getAnimalWithCategories",
  async () => {
    const response = await get<AnimalWithCategoryApiResponse[]>(
      ANIMALS_WITH_CATEGORIES_URL,
    );

    return response.map(mapAnimalWithCategory);
  },
);

export const createAnimalWithCategory = createAsyncThunk<
  AnimalWithCategory,
  Omit<AnimalWithCategory, "id">
>("animalWithCategories/createAnimalWithCategory", async (relation) => {
  const response = await create<
    AnimalWithCategoryApiResponse[],
    Omit<AnimalWithCategory, "id">
  >(ANIMALS_WITH_CATEGORIES_URL, relation);

  return mapAnimalWithCategory(response[0]);
});

export const deleteAnimalWithCategory = createAsyncThunk<string, string>(
  "animalWithCategories/deleteAnimalWithCategory",
  async (id) => {
    await remove(ANIMALS_WITH_CATEGORIES_URL, id);

    return id;
  },
);
