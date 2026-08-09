import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../store";
import { getCategories, deleteCategory } from "../store/thunks/categoryThunks";

import CreateCategoryModal from "../components/categories/CreateCategoryModal";
import EditCategoryModal from "../components/categories/EditCategoryModal";

import type { Category } from "../interfaces/category.interface";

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
  ErrorMessage,
} from "./CategoriesPage.styles";

const CategoriesPage = () => {
  const dispatch = useDispatch<AppDispatch>();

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

  if (loading) {
    return <Message>Loading categories...</Message>;
  }

  if (error) {
    return <ErrorMessage>{error}</ErrorMessage>;
  }

  return (
    <Page>
      <Header>
        <Title>Categories</Title>

        <AddButton type="button" onClick={() => setIsCreateModalOpen(true)}>
          Add Category
        </AddButton>
      </Header>

      {categories.length === 0 ? (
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
            {categories.map((category, index) => (
              <tr key={category.id}>
                <td>{index + 1}</td>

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
