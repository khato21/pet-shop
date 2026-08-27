import {createBrowserRouter, Navigate} from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout/AdminLayout";

import CategoriesPage from "../pages/CategoriesPage";
import AnimalsPage from "../pages/AnimalsPage";
import AnimalsWithCategoriesPage from "../pages/AnimalsWithCategoriesPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AdminLayout/>,
        children: [
            {
                index: true,
                element: <Navigate to="/categories" replace/>,
            },
            {
                path: "categories",
                element: <CategoriesPage/>,
            },
            {
                path: "animals",
                element: <AnimalsPage/>,
            },
            {
                path: "animals-with-categories",
                element: <AnimalsWithCategoriesPage/>,
            },
        ],
    },
]);
