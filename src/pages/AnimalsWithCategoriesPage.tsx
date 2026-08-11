import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";

import type { AppDispatch, RootState } from "../store";

import { getAnimals } from "../store/thunks/animalThunks";
import { getCategories } from "../store/thunks/categoryThunks";
import { getAnimalWithCategories } from "../store/thunks/animalWithCategoryThunks";

import AddAnimalCategoryModal from "../components/animalsWithCategories/AddAnimalCategoryModal";
import ManageCategoriesModal from "../components/animalsWithCategories/ManageCategoriesModal";

import type { Animal } from "../interfaces/animal.interface";

import { normalizeSearch } from "../utils/search/normalizeSearch";

import {
  Page,
  Header,
  Title,
  AddButton,
  ManageButton,
  Table,
  Actions,
  Message,
} from "./AnimalCategoriesStyles";

interface AdminLayoutContext {
  search: string;
}

const AnimalsWithCategoriesPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { search } = useOutletContext<AdminLayoutContext>();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  const {
    animals,
    loading: animalsLoading,
    error: animalsError,
  } = useSelector((state: RootState) => state.animals);

  const {
    categories,
    loading: categoriesLoading,
    error: categoriesError,
  } = useSelector((state: RootState) => state.categories);

  const {
    animalWithCategories,
    loading: relationsLoading,
    error: relationsError,
  } = useSelector((state: RootState) => state.animalWithCategories);

  useEffect(() => {
    dispatch(getAnimals());
    dispatch(getCategories());
    dispatch(getAnimalWithCategories());
  }, [dispatch]);

  const loading = animalsLoading || categoriesLoading || relationsLoading;

  const error = animalsError || categoriesError || relationsError;

  const handleAnimalCategoryAdded = () => {
    setIsAddModalOpen(false);

    dispatch(getAnimalWithCategories());
  };

  const handleManageCategories = (animal: Animal) => {
    setSelectedAnimal(animal);
  };

  const handleManageModalClose = () => {
    setSelectedAnimal(null);

    dispatch(getAnimalWithCategories());
  };

  if (loading) {
    return "Loading animals with categories...";
  }

  if (error) {
    return error;
  }

  /*
   * Only animals that have at least one relation
   * in animals_with_categories are displayed.
   *
   * One animal = one table row.
   */
  const categorizedAnimals = animals.filter((animal) =>
    animalWithCategories.some((relation) => relation.animal_id === animal.id),
  );

  const normalizedSearch = normalizeSearch(search);

  const filteredAnimals = categorizedAnimals.filter((animal) => {
    if (!normalizedSearch) {
      return true;
    }

    const animalMatches =
      normalizeSearch(animal.id).includes(normalizedSearch) ||
      normalizeSearch(animal.name).includes(normalizedSearch);

    const relationMatches = animalWithCategories
      .filter((relation) => relation.animal_id === animal.id)
      .some((relation) => {
        const category = categories.find(
          (item) => item.id === relation.category_id,
        );

        const relationIdMatches = normalizeSearch(relation.id).includes(
          normalizedSearch,
        );

        const categoryMatches =
          category !== undefined &&
          (normalizeSearch(category.id).includes(normalizedSearch) ||
            normalizeSearch(category.title).includes(normalizedSearch));

        return relationIdMatches || categoryMatches;
      });

    return animalMatches || relationMatches;
  });

  return (
    <Page>
      <Header>
        <Title>Animals With Categories</Title>

        <AddButton type="button" onClick={() => setIsAddModalOpen(true)}>
          Add Animal to Category
        </AddButton>
      </Header>

      {filteredAnimals.length === 0 ? (
        <Message>No animal categories found.</Message>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>Relation ID</th>
              <th>Animal ID + Name</th>
              <th>Category ID + Name</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredAnimals.map((animal) => {
              const animalIndex = animals.findIndex(
                (item) => item.id === animal.id,
              );

              const animalRelations = animalWithCategories.filter(
                (relation) => relation.animal_id === animal.id,
              );

              /*
               * One visual Relation ID for one animal.
               *
               * The real relation UUIDs stay inside
               * animalRelations and are used by
               * ManageCategoriesModal.
               */
              const firstRelation = animalRelations[0];

              const relationIndex = animalWithCategories.findIndex(
                (relation) => relation.id === firstRelation.id,
              );

              return (
                <tr key={animal.id}>
                  <td>#{relationIndex + 1}</td>

                  <td>
                    #{animalIndex + 1} {animal.name}
                  </td>

                  <td>
                    {animalRelations.map((relation) => {
                      const categoryIndex = categories.findIndex(
                        (category) => category.id === relation.category_id,
                      );

                      const category = categories.find(
                        (category) => category.id === relation.category_id,
                      );

                      if (!category) {
                        return null;
                      }

                      return (
                        <div key={relation.id}>
                          #{categoryIndex + 1} {category.title}
                        </div>
                      );
                    })}
                  </td>

                  <td>
                    <Actions>
                      <ManageButton
                        type="button"
                        onClick={() => handleManageCategories(animal)}
                      >
                        Manage Categories
                      </ManageButton>
                    </Actions>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}

      {isAddModalOpen && (
        <AddAnimalCategoryModal
          onClose={() => setIsAddModalOpen(false)}
          onAdded={handleAnimalCategoryAdded}
        />
      )}

      {selectedAnimal && (
        <ManageCategoriesModal
          animal={selectedAnimal}
          onClose={handleManageModalClose}
        />
      )}
    </Page>
  );
};

export default AnimalsWithCategoriesPage;
