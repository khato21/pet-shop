import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useOutletContext } from "react-router-dom";

import type { AppDispatch, RootState } from "../store";

import { getAnimals, deleteAnimal } from "../store/thunks/animalThunks";

import CreateAnimalModal from "../components/animals/CreateAnimalModal";
import EditAnimalModal from "../components/animals/EditAnimalModal";

import type { Animal } from "../interfaces/animal.interface";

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
} from "./AnimalsPage.styles";

interface AdminLayoutContext {
  search: string;
}

const AnimalsPage = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { search } = useOutletContext<AdminLayoutContext>();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

  const { animals, loading, error } = useSelector(
    (state: RootState) => state.animals,
  );

  useEffect(() => {
    dispatch(getAnimals());
  }, [dispatch]);

  const handleAnimalCreated = () => {
    setIsCreateModalOpen(false);

    dispatch(getAnimals());
  };

  const handleEditClick = (animal: Animal) => {
    setSelectedAnimal(animal);
  };

  const handleAnimalUpdated = () => {
    setSelectedAnimal(null);

    dispatch(getAnimals());
  };

  const handleDeleteClick = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this animal?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await dispatch(deleteAnimal(id)).unwrap();
    } catch {
      // Error is handled by Redux state.
    }
  };

  const formatPrice = (price: number): string => {
    return Number(price.toFixed(2)).toString();
  };

  const normalizedSearch = normalizeSearch(search);

  const filteredAnimals = animals.filter((animal) => {
    if (!normalizedSearch) {
      return true;
    }

    return (
      normalizeSearch(animal.name).includes(normalizedSearch) ||
      normalizeSearch(animal.description).includes(normalizedSearch)
    );
  });

  if (loading) {
    return "Loading animals...";
  }

  if (error) {
    return error;
  }

  return (
    <Page>
      <Header>
        <Title>Animals</Title>

        <AddButton type="button" onClick={() => setIsCreateModalOpen(true)}>
          Add Animal
        </AddButton>
      </Header>

      {filteredAnimals.length === 0 ? (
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
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredAnimals.map((animal, index) => (
              <tr key={animal.id}>
                <td>#{index + 1}</td>

                <td>
                  <AnimalImage src={animal.imageUrl} alt={animal.name} />
                </td>

                <td>{animal.name}</td>

                <td>${formatPrice(animal.priceUSD)}</td>

                <td>GEL {formatPrice(animal.priceGEL)}</td>

                <td>{animal.description}</td>

                <td>{animal.isPopular ? "Yes" : "No"}</td>

                <td>{animal.stock}</td>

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
            ))}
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
