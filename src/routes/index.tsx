import { createBrowserRouter, Navigate } from "react-router-dom";

import CategoriesPage from "../pages/CategoriesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/categories" replace />,
  },
  {
    path: "/categories",
    element: <CategoriesPage />,
  },
]);
