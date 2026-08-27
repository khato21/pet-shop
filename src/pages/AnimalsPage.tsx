import {useEffect, useRef, useState} from "react";
import {useOutletContext} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";

import {useAnimals} from "../hooks/useAnimals";

import CreateAnimalModal from "../components/animals/CreateAnimalModal";
import EditAnimalModal from "../components/animals/EditAnimalModal";

import type {Animal} from "../interfaces/animal.interface";

import type {AppDispatch, RootState} from "../store";

import {getCategories} from "../store/thunks/categoryThunks";
import {getAnimalWithCategories} from "../store/thunks/animalWithCategoryThunks";

import {normalizeSearch} from "../utils/search/normalizeSearch";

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

    const {search} = useOutletContext<AdminLayoutContext>();

    const {animals, loading, error, deleteAnimalById, sendMessage} =
        useAnimals();

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

    const [recentlyChangedAnimalId, setRecentlyChangedAnimalId] = useState<
        string | null
    >(null);

    const previousAnimalsRef = useRef<Animal[]>([]);
    const initializedAnimalsRef = useRef(false);
    const recentlyChangedTimeoutRef = useRef<ReturnType<
        typeof setTimeout
    > | null>(null);

    const {categories} = useSelector((state: RootState) => state.categories);

    const {animalWithCategories} = useSelector(
        (state: RootState) => state.animalWithCategories,
    );

    useEffect(() => {
        dispatch(getCategories());
        dispatch(getAnimalWithCategories());
    }, [dispatch]);

    useEffect(() => {
        if (loading) {
            return;
        }

        if (!initializedAnimalsRef.current) {
            previousAnimalsRef.current = animals;
            initializedAnimalsRef.current = true;
            return;
        }

        const previousAnimals = previousAnimalsRef.current;

        const newlyCreatedAnimal = animals.find(
            (animal) =>
                !previousAnimals.some((previous) => previous.id === animal.id),
        );

        const updatedAnimal = animals.find((animal) => {
            const previousAnimal = previousAnimals.find(
                (previous) => previous.id === animal.id,
            );

            if (!previousAnimal) {
                return false;
            }

            return animal.updatedAt !== previousAnimal.updatedAt;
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
    }, [animals, loading]);

    useEffect(() => {
        return () => {
            if (recentlyChangedTimeoutRef.current) {
                clearTimeout(recentlyChangedTimeoutRef.current);
            }
        };
    }, []);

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

    const formatPrice = (price: number): string => {
        return Number(price.toFixed(2)).toString();
    };

    const normalizedSearch = normalizeSearch(search);

    const filteredAnimals = animals.filter((animal) => {
        if (!normalizedSearch) {
            return true;
        }

        return normalizeSearch(animal.name).includes(normalizedSearch);
    });

    const animalsByCreationDate = [...animals].sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

        return dateA - dateB;
    });

    const displayIdMap = new Map<string, number>();

    animalsByCreationDate.forEach((animal, index) => {
        displayIdMap.set(animal.id, index + 1);
    });

    const sortedAnimals = [...filteredAnimals].sort((a, b) => {
        if (recentlyChangedAnimalId === a.id) {
            return -1;
        }

        if (recentlyChangedAnimalId === b.id) {
            return 1;
        }

        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;

        return dateA - dateB;
    });

    if (error && animals.length === 0) {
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
                    {sortedAnimals.map((animal) => {
                        const animalRelations = animalWithCategories.filter(
                            (relation) => relation.animal_id === animal.id,
                        );

                        const animalCategories = animalRelations
                            .map((relation) =>
                                categories.find(
                                    (category) => category.id === relation.category_id,
                                ),
                            )
                            .filter((category) => category !== undefined);

                        const displayId = displayIdMap.get(animal.id);

                        return (
                            <tr key={animal.id}>
                                <td>#{displayId}</td>

                                <td>
                                    <AnimalImage src={animal.imageUrl} alt={animal.name}/>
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
