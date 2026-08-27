import {createSlice} from "@reduxjs/toolkit";

import type {AnimalWithCategoryState} from "../../interfaces/animal-with-category-state.interface";

import {
    getAnimalWithCategories,
    createAnimalWithCategory,
    deleteAnimalWithCategory,
} from "../thunks/animalWithCategoryThunks";

const initialState: AnimalWithCategoryState = {
    animalWithCategories: [],
    loading: false,
    error: null,
};

const animalWithCategorySlice = createSlice({
    name: "animalWithCategories",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // GET
            .addCase(getAnimalWithCategories.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAnimalWithCategories.fulfilled, (state, action) => {
                state.loading = false;
                state.animalWithCategories = action.payload;
            })
            .addCase(getAnimalWithCategories.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to get animal categories";
            })

            // POST
            .addCase(createAnimalWithCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createAnimalWithCategory.fulfilled, (state, action) => {
                state.loading = false;
                state.animalWithCategories.push(action.payload);
            })
            .addCase(createAnimalWithCategory.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.error.message ?? "Failed to add animal to category";
            })

            // DELETE
            .addCase(deleteAnimalWithCategory.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteAnimalWithCategory.fulfilled, (state, action) => {
                state.loading = false;

                state.animalWithCategories = state.animalWithCategories.filter(
                    (relation) => relation.id !== action.payload,
                );
            })
            .addCase(deleteAnimalWithCategory.rejected, (state, action) => {
                state.loading = false;
                state.error =
                    action.error.message ?? "Failed to remove animal from category";
            });
    },
});

export default animalWithCategorySlice.reducer;
