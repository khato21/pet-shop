import { createAsyncThunk } from "@reduxjs/toolkit";

import type {
  Animal,
  AnimalApiResponse,
} from "../../interfaces/animal.interface";

import { get, create, update, remove } from "../../services/apiClient";

const ANIMALS_URL = "animals";

const mapAnimal = (animal: AnimalApiResponse): Animal => ({
  id: animal.id,
  name: animal.data.name,
  priceUSD: animal.data.priceUSD,
  priceGEL: animal.data.priceGEL,
  description: animal.data.description,
  isPopular: animal.data.isPopular,
  stock: animal.data.stock,
  imageUrl: animal.data.imageUrl,
});

export const getAnimals = createAsyncThunk<Animal[]>(
  "animals/getAnimals",
  async () => {
    const response = await get<AnimalApiResponse[]>(ANIMALS_URL);

    return response.map(mapAnimal);
  },
);

export const createAnimal = createAsyncThunk<Animal, Omit<Animal, "id">>(
  "animals/createAnimal",
  async (animal) => {
    const response = await create<AnimalApiResponse[], Omit<Animal, "id">>(
      ANIMALS_URL,
      animal,
    );

    return mapAnimal(response[0]);
  },
);

export const updateAnimal = createAsyncThunk<
  Animal,
  {
    id: string;
    animal: Omit<Animal, "id">;
  }
>("animals/updateAnimal", async ({ id, animal }) => {
  await update<AnimalApiResponse, Omit<Animal, "id">>(ANIMALS_URL, id, animal);

  return {
    id,
    ...animal,
  };
});

export const deleteAnimal = createAsyncThunk<string, string>(
  "animals/deleteAnimal",
  async (id) => {
    await remove(ANIMALS_URL, id);

    return id;
  },
);
