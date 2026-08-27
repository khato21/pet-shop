import {createAsyncThunk} from "@reduxjs/toolkit";

import type {
    Category,
    CategoryApiResponse,
} from "../../interfaces/category.interface";

import {get, create, update, remove} from "../../services/apiClient";

import type {RootState} from "../index";

const CATEGORIES_URL = "categories";

const mapCategory = (category: CategoryApiResponse): Category => ({
    id: category.id,
    title: category.data.title,
    description: category.data.description,
});

export const getCategories = createAsyncThunk<
    Category[],
    void,
    {
        state: RootState;
    }
>(
    "categories/getCategories",
    async () => {
        const response = await get<CategoryApiResponse[]>(CATEGORIES_URL);

        return response.map(mapCategory);
    },
    {
        condition: (_, {getState}) => {
            const {categories} = getState();

            if (categories.loading) {
                return false;
            }

            if (categories.categories.length > 0) {
                return false;
            }

            return true;
        },
    },
);

export const createCategory = createAsyncThunk<Category, Omit<Category, "id">>(
    "categories/createCategory",
    async (category) => {
        const response = await create<CategoryApiResponse[], Omit<Category, "id">>(
            CATEGORIES_URL,
            category,
        );

        return mapCategory(response[0]);
    },
);

export const updateCategory = createAsyncThunk<
    Category,
    {
        id: string;
        category: Omit<Category, "id">;
    }
>("categories/updateCategory", async ({id, category}) => {
    await update<CategoryApiResponse, Omit<Category, "id">>(
        CATEGORIES_URL,
        id,
        category,
    );

    return {
        id,
        title: category.title,
        description: category.description,
    };
});

export const deleteCategory = createAsyncThunk<string, string>(
    "categories/deleteCategory",
    async (id) => {
        await remove(CATEGORIES_URL, id);

        return id;
    },
);
