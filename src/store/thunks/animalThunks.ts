import {createAsyncThunk} from "@reduxjs/toolkit";

import type {
    Animal,
    AnimalApiResponse,
} from "../../interfaces/animal.interface";

import {get, create, update, remove} from "../../services/apiClient";

import type {RootState} from "../index";

const ANIMALS_URL = "animals";

type AnimalInput = Omit<Animal, "id" | "createdAt" | "updatedAt">;

const mapAnimal = (animal: AnimalApiResponse): Animal => ({
    id: animal.id,
    name: animal.data.name,
    priceUSD: animal.data.priceUSD,
    priceGEL: animal.data.priceGEL,
    description: animal.data.description,
    isPopular: animal.data.isPopular,
    stock: animal.data.stock,
    imageUrl: animal.data.imageUrl,
    createdAt: animal.createdAt,
    updatedAt: animal.updatedAt,
});

export const getAnimals = createAsyncThunk<
    Animal[],
    void,
    {
        state: RootState;
    }
>(
    "animals/getAnimals",
    async () => {
        const response = await get<AnimalApiResponse[]>(ANIMALS_URL);

        return response.map(mapAnimal);
    },
    {
        condition: (_, {getState}) => {
            const {animals} = getState();

            if (animals.loading) {
                return false;
            }

            return true;
        },
    },
);

export const createAnimal = createAsyncThunk<Animal, AnimalInput>(
    "animals/createAnimal",
    async (animal) => {
        const response = await create<AnimalApiResponse[], AnimalInput>(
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
        animal: AnimalInput;
    }
>("animals/updateAnimal", async ({id, animal}) => {
    await update<AnimalApiResponse, AnimalInput>(ANIMALS_URL, id, animal);

    return {
        id,
        ...animal,
        updatedAt: new Date().toISOString(),
    };
});

export const deleteAnimal = createAsyncThunk<string, string>(
    "animals/deleteAnimal",
    async (id) => {
        await remove(ANIMALS_URL, id);

        return id;
    },
);
