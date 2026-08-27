import {configureStore} from "@reduxjs/toolkit";

import categoryReducer from "./slices/categorySlice";
import animalReducer from "./slices/animalSlice";
import animalWithCategoryReducer from "./slices/animalWithCategorySlice";

export const store = configureStore({
    reducer: {
        categories: categoryReducer,
        animals: animalReducer,
        animalWithCategories: animalWithCategoryReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
