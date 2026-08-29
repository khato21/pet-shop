import { useEffect, useMemo, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { useAnimals } from "../hooks/useAnimals";

import CreateAnimalModal from "../components/animals/CreateAnimalModal";
import EditAnimalModal from "../components/animals/EditAnimalModal";

import type { Animal } from "../interfaces/animal.interface";

import type { AppDispatch, RootState } from "../store";

import { getCategories } from "../store/thunks/categoryThunks";
import { getAnimalWithCategories } from "../store/thunks/animalWithCategoryThunks";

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
  AnimalImage,
  DescriptionCell,
} from "./AnimalsPage.styles";

interface AdminLayoutContext {
  search: string;
}

const RECENTLY_CHANGED_DURATION = 3000;

const AnimalsPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { search } = useOutletContext<AdminLayoutContext>();

  const {
    animals,
    loading: animalsLoading,
    error: animalsError,
    deleteAnimalById,
    sendMessage,
  } = useAnimals();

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

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  const [recentlyChangedAnimalId, setRecentlyChangedAnimalId] = useState<
    string | null
  >(null);

  const previousAnimalsRef = useRef<Animal[]>([]);
  const isInitialFetchRef = useRef(true); // ⬅️ ინიციალიზაციის დროშა

  const recentlyChangedTimeoutRef = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);

  /*
   * ---------------------------------------------------------
   * Animals + Categories
   * ---------------------------------------------------------
   */
  const animalsWithCategories = useMemo(() => {
    return animals.map((animal) => {
      const relatedCategoryIds = animalWithCategories
        .filter((relation) => relation.animal_id === animal.id)
        .map((relation) => relation.category_id);

      const animalCategories = categories.filter((category) =>
        relatedCategoryIds.includes(category.id),
      );

      return {
        animal,
        categories: animalCategories,
      };
    });
  }, [animals, animalWithCategories, categories]);

  /*
   * ---------------------------------------------------------
   * Load categories and animal-category relations
   * ---------------------------------------------------------
   */
  useEffect(() => {
    dispatch(getCategories());
    dispatch(getAnimalWithCategories());
  }, [dispatch]);

  /*
   * ---------------------------------------------------------
   * Detect CREATE / UPDATE (REAL-TIME ONLY, NO REFRESH TRAP)
   * ---------------------------------------------------------
   */
  useEffect(() => {
    // 1. თუ ჯერ იტვირთება, არაფერს ვაკეთებთ
    if (animalsLoading) {
      return;
    }

    // 2. პირველი ჩატვირთვისას (დარეფრეში) უბრალოდ ვინახავთ მონაცემებს და გამვდივართ
    if (isInitialFetchRef.current) {
      previousAnimalsRef.current = animals;
      if (animals.length > 0) {
        isInitialFetchRef.current = false; // ჩატვირთვა დასრულდა
      }
      return;
    }

    const previousAnimals = previousAnimalsRef.current;

    // ა) ახალი შექმნილი ცხოველის პოვნა
    const newlyCreatedAnimal = animals.find(
      (animal) =>
        !previousAnimals.some((previous) => previous.id === animal.id),
    );

    // ბ) განახლებული ცხოველის პოვნა (შედარება ველების მიხედვით და არა updatedAt-ით)
    const updatedAnimal = animals.find((animal) => {
      const previousAnimal = previousAnimals.find(
        (previous) => previous.id === animal.id,
      );

      if (!previousAnimal) return false;

      // ვამოწმებთ, შეიცვალა თუ არა რომელიმე შინაარსობრივი ველი რეალურ დროში
      return (
        animal.name !== previousAnimal.name ||
        animal.priceGEL !== previousAnimal.priceGEL ||
        animal.priceUSD !== previousAnimal.priceUSD ||
        animal.description !== previousAnimal.description ||
        animal.stock !== previousAnimal.stock ||
        animal.isPopular !== previousAnimal.isPopular ||
        animal.imageUrl !== previousAnimal.imageUrl
      );
    });

    const changedAnimal = newlyCreatedAnimal ?? updatedAnimal;

    if (changedAnimal) {
      setRecentlyChangedAnimalId(changedAnimal.id);

      if (recentlyChangedTimeoutRef.current) {
        clearTimeout(recentlyChangedTimeoutRef.current);
      }

      recentlyChangedTimeoutRef.current = setTimeout(() => {
        setRecentlyChangedAnimalId(null);
        recentlyChangedTimeoutRef.current = null;
      }, RECENTLY_CHANGED_DURATION);
    }

    previousAnimalsRef.current = animals;
  }, [animals, animalsLoading]);

  /*
   * ---------------------------------------------------------
   * Cleanup temporary timer
   * ---------------------------------------------------------
   */
  useEffect(() => {
    return () => {
      if (recentlyChangedTimeoutRef.current) {
        clearTimeout(recentlyChangedTimeoutRef.current);
      }
    };
  }, []);

  /*
   * ---------------------------------------------------------
   * CREATE
   * ---------------------------------------------------------
   */
  const handleAnimalCreated = () => {
    setIsCreateModalOpen(false);

    sendMessage(
      JSON.stringify({
        type: "RESOURCE_CHANGED",
        source: "ADMIN",
        action: "CREATE",
        resource: "animals",
      }),
    );
  };

  /*
   * ---------------------------------------------------------
   * EDIT
   * ---------------------------------------------------------
   */
  const handleEditClick = (animal: Animal) => {
    setSelectedAnimal(animal);
  };

  const handleAnimalUpdated = (animalId: string) => {
    setSelectedAnimal(null);

    sendMessage(
      JSON.stringify({
        type: "RESOURCE_CHANGED",
        source: "ADMIN",
        action: "UPDATE",
        resource: "animals",
        id: animalId,
      }),
    );
  };

  /*
   * ---------------------------------------------------------
   * DELETE
   * ---------------------------------------------------------
   */
  const handleDeleteClick = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this animal?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteAnimalById(id);

      sendMessage(
        JSON.stringify({
          type: "RESOURCE_CHANGED",
          source: "ADMIN",
          action: "DELETE",
          resource: "animals",
          id,
        }),
      );
    } catch {
      // Error is handled by Redux state.
    }
  };

  /*
   * ---------------------------------------------------------
   * Price formatting
   * ---------------------------------------------------------
   */
  const formatPrice = (price: number): string => {
    return Number(price.toFixed(2)).toString();
  };

  /*
   * ---------------------------------------------------------
   * Search
   * ---------------------------------------------------------
   */
  const normalizedSearch = normalizeSearch(search);

  const filteredAnimals = animalsWithCategories.filter(({ animal }) => {
    if (!normalizedSearch) {
      return true;
    }

    return normalizeSearch(animal.name).includes(normalizedSearch);
  });

  /*
   * ---------------------------------------------------------
   * Display ID
   * ---------------------------------------------------------
   */
  const animalsByCreationDate = [...animalsWithCategories].sort((a, b) => {
    const dateA = a.animal.createdAt
      ? new Date(a.animal.createdAt).getTime()
      : 0;

    const dateB = b.animal.createdAt
      ? new Date(b.animal.createdAt).getTime()
      : 0;

    return dateA - dateB;
  });

  const displayIdMap = new Map<string, number>();

  animalsByCreationDate.forEach(({ animal }, index) => {
    displayIdMap.set(animal.id, index + 1);
  });

  /*
   * ---------------------------------------------------------
   * Final table order
   * ---------------------------------------------------------
   */
  const sortedAnimals = [...filteredAnimals].sort((a, b) => {
    if (recentlyChangedAnimalId === a.animal.id) {
      return -1;
    }

    if (recentlyChangedAnimalId === b.animal.id) {
      return 1;
    }

    const dateA = a.animal.createdAt
      ? new Date(a.animal.createdAt).getTime()
      : 0;

    const dateB = b.animal.createdAt
      ? new Date(b.animal.createdAt).getTime()
      : 0;

    return dateA - dateB;
  });

  /*
   * ---------------------------------------------------------
   * Combined loading / error
   * ---------------------------------------------------------
   */
  const loading = animalsLoading || categoriesLoading || relationsLoading;

  const pageError = animalsError || categoriesError || relationsError;

  if (pageError && animals.length === 0) {
    return pageError;
  }

  return (
    <Page>
      <Header>
        <Title>Animals</Title>

        <AddButton type="button" onClick={() => setIsCreateModalOpen(true)}>
          Add Animal
        </AddButton>
      </Header>

      {loading && animals.length === 0 ? (
        <Message>Loading animals...</Message>
      ) : sortedAnimals.length === 0 ? (
        <Message>No animals found.</Message>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Image</th>
              <th>Name</th>
              <th>Price USD</th>
              <th>Price GEL</th>
              <th>Description</th>
              <th>Popular</th>
              <th>Stock</th>
              <th>Category</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {sortedAnimals.map(({ animal, categories: animalCategories }) => {
              const displayId = displayIdMap.get(animal.id);

              return (
                <tr key={animal.id}>
                  <td>#{displayId}</td>

                  <td>
                    <AnimalImage src={animal.imageUrl} alt={animal.name} />
                  </td>

                  <td>{animal.name}</td>

                  <td>${formatPrice(animal.priceUSD)}</td>

                  <td>GEL {formatPrice(animal.priceGEL)}</td>

                  <td>
                    <DescriptionCell title={animal.description}>
                      {animal.description}
                    </DescriptionCell>
                  </td>

                  <td>{animal.isPopular ? "Yes" : "No"}</td>

                  <td>{animal.stock}</td>

                  <td>
                    {animalCategories.length === 0
                      ? "No category"
                      : animalCategories.map((category) => (
                          <div key={category.id}>{category.title}</div>
                        ))}
                  </td>

                  <td>
                    <Actions>
                      <ActionButton
                        type="button"
                        onClick={() => handleEditClick(animal)}
                      >
                        Edit
                      </ActionButton>

                      <DeleteButton
                        type="button"
                        onClick={() => handleDeleteClick(animal.id)}
                      >
                        Delete
                      </DeleteButton>
                    </Actions>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}

      {isCreateModalOpen && (
        <CreateAnimalModal
          onClose={() => setIsCreateModalOpen(false)}
          onCreated={handleAnimalCreated}
        />
      )}

      {selectedAnimal && (
        <EditAnimalModal
          animal={selectedAnimal}
          onClose={() => setSelectedAnimal(null)}
          onUpdated={handleAnimalUpdated}
        />
      )}
    </Page>
  );
};

export default AnimalsPage;
