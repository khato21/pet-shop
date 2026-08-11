import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";

import type { AppDispatch, RootState } from "../store";
import { getCategories, deleteCategory } from "../store/thunks/categoryThunks";

import CreateCategoryModal from "../components/categories/CreateCategoryModal";
import EditCategoryModal from "../components/categories/EditCategoryModal";

import type { Category } from "../interfaces/category.interface";

import { normalizeSearch } from "../utils/search/normalizeSearch";

import {
  Page,
  Header,
  Title,
  AddButton,
  Table,
  Actions,
  ActionButton,
  DeleteButton,
  Message,
} from "./CategoriesPage.styles";

interface OutletContext {
  search: string;
}

const CategoriesPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { search } = useOutletContext<OutletContext>();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const { categories, loading, error } = useSelector(
    (state: RootState) => state.categories,
  );

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  const handleCategoryCreated = () => {
    setIsCreateModalOpen(false);
  };

  const handleEditClick = (category: Category) => {
    setSelectedCategory(category);
  };

  const handleCategoryUpdated = () => {
    setSelectedCategory(null);
  };

  const handleDeleteClick = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await dispatch(deleteCategory(id)).unwrap();
    } catch {
      // Error is handled by Redux state.
    }
  };

  const normalizedSearch = normalizeSearch(search);

  const filteredCategories = categories.filter((category) => {
    if (!normalizedSearch) {
      return true;
    }

    return (
      normalizeSearch(category.title).includes(normalizedSearch) ||
      normalizeSearch(category.description).includes(normalizedSearch)
    );
  });

  if (loading) {
    return "Loading categories...";
  }

  if (error) {
    return error;
  }

  return (
    <Page>
      <Header>
        <Title>Categories</Title>

        <AddButton type="button" onClick={() => setIsCreateModalOpen(true)}>
          Add Category
        </AddButton>
      </Header>

      {filteredCategories.length === 0 ? (
        <Message>No categories found.</Message>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredCategories.map((category, index) => (
              <tr key={category.id}>
                <td>#{index + 1}</td>

                <td>{category.title}</td>

                <td>{category.description}</td>

                <td>
                  <Actions>
                    <ActionButton
                      type="button"
                      onClick={() => handleEditClick(category)}
                    >
                      Edit
                    </ActionButton>

                    <DeleteButton
                      type="button"
                      onClick={() => handleDeleteClick(category.id)}
                    >
                      Delete
                    </DeleteButton>
                  </Actions>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {isCreateModalOpen && (
        <CreateCategoryModal
          onClose={() => setIsCreateModalOpen(false)}
          onCreated={handleCategoryCreated}
        />
      )}

      {selectedCategory && (
        <EditCategoryModal
          category={selectedCategory}
          onClose={() => setSelectedCategory(null)}
          onUpdated={handleCategoryUpdated}
        />
      )}
    </Page>
  );
};

export default CategoriesPage;
