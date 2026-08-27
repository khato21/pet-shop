import {createSlice} from "@reduxjs/toolkit";

import type {AnimalState} from "../../interfaces/animal-state.interface";

import {
    getAnimals,
    createAnimal,
    updateAnimal,
    deleteAnimal,
} from "../thunks/animalThunks";

const initialState: AnimalState = {
    animals: [],
    loading: false,
    error: null,
};

const animalSlice = createSlice({
    name: "animals",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getAnimals.pending, (state) => {
                if (state.animals.length === 0) {
                    state.loading = true;
                }

                state.error = null;
            })
            .addCase(getAnimals.fulfilled, (state, action) => {
                state.loading = false;
                state.animals = action.payload;
            })
            .addCase(getAnimals.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to get animals";
            })

            .addCase(createAnimal.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createAnimal.fulfilled, (state, action) => {
                state.loading = false;

                state.animals.push(action.payload);
            })
            .addCase(createAnimal.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to create animal";
            })

            .addCase(updateAnimal.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateAnimal.fulfilled, (state, action) => {
                state.loading = false;

                const index = state.animals.findIndex(
                    (animal) => animal.id === action.payload.id,
                );

                if (index !== -1) {
                    state.animals[index] = {
                        ...action.payload,
                        createdAt: state.animals[index].createdAt,
                    };
                }
            })
            .addCase(updateAnimal.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to update animal";
            })

            .addCase(deleteAnimal.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteAnimal.fulfilled, (state, action) => {
                state.loading = false;

                state.animals = state.animals.filter(
                    (animal) => animal.id !== action.payload,
                );
            })
            .addCase(deleteAnimal.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message ?? "Failed to delete animal";
            });
    },
});

export default animalSlice.reducer;
