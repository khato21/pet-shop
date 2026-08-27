import {createAsyncThunk} from "@reduxjs/toolkit";

import type {AnimalWithCategory} from "../../interfaces/animal-with-category.interface";

import {get, create, remove} from "../../services/apiClient";

import type {RootState} from "../index";

const ANIMALS_WITH_CATEGORIES_URL = "animals_with_categories";
const WEBSOCKET_URL = "ws://localhost:3001";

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

const notifyWebSocket = (
    action: "CREATE" | "DELETE",
    id?: string,
): Promise<void> => {
    return new Promise((resolve) => {
        const socket = new WebSocket(WEBSOCKET_URL);

        const message = JSON.stringify({
            type: "RESOURCE_CHANGED",
            source: "ADMIN",
            action,
            resource: ANIMALS_WITH_CATEGORIES_URL,
            id,
        });

        socket.onopen = () => {
            console.log("[WebSocket] Admin connected");

            socket.send(message);

            console.log("[WebSocket] Change sent:", {
                source: "ADMIN",
                action,
                resource: ANIMALS_WITH_CATEGORIES_URL,
                id,
            });

            socket.close();
            resolve();
        };

        socket.onerror = (error) => {
            console.error("[WebSocket] Failed to notify server:", error);

            socket.close();
            resolve();
        };

        socket.onclose = () => {
            console.log("[WebSocket] Admin disconnected");
        };
    });
};

export const getAnimalWithCategories = createAsyncThunk<
    AnimalWithCategory[],
    void,
    {
        state: RootState;
    }
>(
    "animalWithCategories/getAnimalWithCategories",
    async () => {
        const response = await get<AnimalWithCategoryApiResponse[]>(
            ANIMALS_WITH_CATEGORIES_URL,
        );

        return response.map(mapAnimalWithCategory);
    },
    {
        condition: (_, {getState}) => {
            const {animalWithCategories} = getState();

            if (animalWithCategories.loading) {
                return false;
            }

            if (animalWithCategories.animalWithCategories.length > 0) {
                return false;
            }

            return true;
        },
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

    const createdRelation = mapAnimalWithCategory(response[0]);

    await notifyWebSocket("CREATE", createdRelation.id);

    return createdRelation;
});

export const deleteAnimalWithCategory = createAsyncThunk<string, string>(
    "animalWithCategories/deleteAnimalWithCategory",
    async (id) => {
        await remove(ANIMALS_WITH_CATEGORIES_URL, id);

        await notifyWebSocket("DELETE", id);

        return id;
    },
);
