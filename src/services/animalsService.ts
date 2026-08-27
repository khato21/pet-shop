import type {Animal, AnimalApiResponse} from "../interfaces/animal.interface";

import {get, create, update, remove} from "./apiClient";

const ANIMALS_URL = "animals";

export const getAnimalsRequest = async (): Promise<AnimalApiResponse[]> => {
    return get<AnimalApiResponse[]>(ANIMALS_URL);
};

export const createAnimalRequest = async (
    animal: Omit<Animal, "id">,
): Promise<AnimalApiResponse[]> => {
    return create<AnimalApiResponse[], Omit<Animal, "id">>(ANIMALS_URL, animal);
};

export const updateAnimalRequest = async (
    id: string,
    animal: Omit<Animal, "id">,
): Promise<void> => {
    await update<AnimalApiResponse, Omit<Animal, "id">>(ANIMALS_URL, id, animal);
};

export const deleteAnimalRequest = async (id: string): Promise<void> => {
    await remove(ANIMALS_URL, id);
};
