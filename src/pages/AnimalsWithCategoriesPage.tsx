import {useEffect, useRef, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useOutletContext} from "react-router-dom";

import type {AppDispatch, RootState} from "../store";

import {getAnimals} from "../store/thunks/animalThunks";
import {getCategories} from "../store/thunks/categoryThunks";
import {getAnimalWithCategories} from "../store/thunks/animalWithCategoryThunks";

import AddAnimalCategoryModal from "../components/animalsWithCategories/AddAnimalCategoryModal";
import ManageCategoriesModal from "../components/animalsWithCategories/ManageCategoriesModal";

import type {Animal} from "../interfaces/animal.interface";

import {normalizeSearch} from "../utils/search/normalizeSearch";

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

const RECENTLY_CHANGED_DURATION = 3000;

const AnimalsWithCategoriesPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    const {search} = useOutletContext<AdminLayoutContext>();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);

    const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);

    const [recentlyChangedAnimalId, setRecentlyChangedAnimalId] = useState<
        string | null
    >(null);

    /*
     * This stores the order currently used by the table.
     *
     * It is intentionally kept separately from the API response order.
     * The API response can change after CREATE/UPDATE, but our table
     * must remember the position an animal had before the change.
     */
    const [orderedAnimalIds, setOrderedAnimalIds] = useState<string[]>([]);

    const orderedAnimalIdsRef = useRef<string[]>([]);

    const previousRelationsRef = useRef<Map<string, string>>(new Map());

    const initializedOrderRef = useRef(false);

    const recentlyChangedTimeoutRef = useRef<ReturnType<
        typeof setTimeout
    > | null>(null);

    const previousOrderBeforeChangeRef = useRef<string[]>([]);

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

    /*
     * Creates a stable signature for every animal's relations.
     *
     * The order of relations in the API response does not matter here.
     * We only want to know whether the actual category relations
     * for an animal changed.
     */
    const createRelationsSnapshot = () => {
        const snapshot = new Map<string, string>();

        animals.forEach((animal) => {
            const relations = animalWithCategories
                .filter((relation) => relation.animal_id === animal.id)
                .map((relation) => `${relation.id}:${relation.category_id}`)
                .sort();

            snapshot.set(animal.id, relations.join("|"));
        });

        return snapshot;
    };

    /*
     * The normal/base order comes from the current API relation order.
     *
     * The first relation belonging to an animal determines its position.
     *
     * This is used only when we need to establish a new order,
     * not to destroy the previous order after an UPDATE.
     */
    const getBaseAnimalIds = (): string[] => {
        return animals
            .filter((animal) =>
                animalWithCategories.some(
                    (relation) => relation.animal_id === animal.id,
                ),
            )
            .sort((animalA, animalB) => {
                const animalARelationIndex = animalWithCategories.findIndex(
                    (relation) => relation.animal_id === animalA.id,
                );

                const animalBRelationIndex = animalWithCategories.findIndex(
                    (relation) => relation.animal_id === animalB.id,
                );

                return animalARelationIndex - animalBRelationIndex;
            })
            .map((animal) => animal.id);
    };

    /*
     * Keep the table order synchronized with CREATE / UPDATE changes.
     *
     * Important:
     *
     * We do NOT simply use the newest API order after every change.
     *
     * Before a change, the table has an existing order.
     * When an animal changes, we temporarily move that animal
     * to the top.
     *
     * After the temporary period, we restore the exact previous order.
     */
    useEffect(() => {
        if (loading) {
            return;
        }

        const currentIds = getBaseAnimalIds();

        if (!initializedOrderRef.current) {
            orderedAnimalIdsRef.current = currentIds;
            setOrderedAnimalIds(currentIds);

            previousRelationsRef.current = createRelationsSnapshot();

            initializedOrderRef.current = true;

            return;
        }

        const previousRelations = previousRelationsRef.current;
        const currentRelations = createRelationsSnapshot();

        let changedAnimalId: string | null = null;

        for (const animal of animals) {
            const previousSignature = previousRelations.get(animal.id);
            const currentSignature = currentRelations.get(animal.id);

            if (previousSignature !== currentSignature) {
                changedAnimalId = animal.id;
                break;
            }
        }

        /*
         * If an animal has just received its first category,
         * it did not exist in the previous table.
         */
        if (!changedAnimalId) {
            for (const animalId of currentIds) {
                if (!previousRelations.has(animalId)) {
                    changedAnimalId = animalId;
                    break;
                }
            }
        }

        if (changedAnimalId) {
            /*
             * Save the order BEFORE moving the changed animal to the top.
             *
             * This is the critical part that was missing before.
             */
            const previousOrder = orderedAnimalIdsRef.current.filter((id) =>
                currentIds.includes(id),
            );

            previousOrderBeforeChangeRef.current = previousOrder;

            /*
             * If this is a completely new animal in the table,
             * there is no old position.
             *
             * In that case we use the current base order as its
             * final position after the temporary top display.
             */
            const wasAlreadyInTable = previousOrder.includes(changedAnimalId);

            const temporaryOrder = [
                changedAnimalId,
                ...previousOrder.filter((id) => id !== changedAnimalId),
            ];

            /*
             * Include any newly appearing IDs that were not present
             * in the previous table.
             */
            currentIds.forEach((id) => {
                if (!temporaryOrder.includes(id)) {
                    temporaryOrder.push(id);
                }
            });

            orderedAnimalIdsRef.current = temporaryOrder;
            setOrderedAnimalIds(temporaryOrder);

            setRecentlyChangedAnimalId(changedAnimalId);

            if (recentlyChangedTimeoutRef.current) {
                clearTimeout(recentlyChangedTimeoutRef.current);
            }

            recentlyChangedTimeoutRef.current = setTimeout(() => {
                setRecentlyChangedAnimalId(null);
                recentlyChangedTimeoutRef.current = null;

                /*
                 * Existing animal:
                 *
                 * Restore EXACTLY the order from before CREATE/UPDATE.
                 */
                if (wasAlreadyInTable) {
                    const restoredOrder = [
                        ...previousOrderBeforeChangeRef.current,
                    ].filter((id) => currentIds.includes(id));

                    /*
                     * Safety: if another animal appeared while the timer
                     * was running, keep it in the table as well.
                     */
                    currentIds.forEach((id) => {
                        if (!restoredOrder.includes(id)) {
                            restoredOrder.push(id);
                        }
                    });

                    orderedAnimalIdsRef.current = restoredOrder;
                    setOrderedAnimalIds(restoredOrder);

                    return;
                }

                /*
                 * Completely new animal:
                 *
                 * There was no previous position, so after the temporary
                 * top display we use the normal API-based order.
                 */
                orderedAnimalIdsRef.current = currentIds;
                setOrderedAnimalIds(currentIds);
            }, RECENTLY_CHANGED_DURATION);
        } else {
            /*
             * No relation change:
             *
             * Keep the existing table order.
             *
             * Only remove IDs that no longer exist and append genuinely
             * new IDs if necessary.
             */
            const synchronizedOrder = orderedAnimalIdsRef.current.filter((id) =>
                currentIds.includes(id),
            );

            currentIds.forEach((id) => {
                if (!synchronizedOrder.includes(id)) {
                    synchronizedOrder.push(id);
                }
            });

            orderedAnimalIdsRef.current = synchronizedOrder;
            setOrderedAnimalIds(synchronizedOrder);
        }

        previousRelationsRef.current = currentRelations;
    }, [animals, animalWithCategories, loading]);

    /*
     * Cleanup the temporary timer when the page is unmounted.
     */
    useEffect(() => {
        return () => {
            if (recentlyChangedTimeoutRef.current) {
                clearTimeout(recentlyChangedTimeoutRef.current);
            }
        };
    }, []);

    const handleAnimalCategoryAdded = () => {
        setIsAddModalOpen(false);

        /*
         * We still ask Redux for the updated relations.
         *
         * This is NOT a browser refresh.
         * The page stays mounted and the local order logic above
         * remembers the old position.
         */
        dispatch(getAnimalWithCategories());
    };

    const handleManageCategories = (animal: Animal) => {
        setSelectedAnimal(animal);
    };

    const handleManageModalClose = () => {
        setSelectedAnimal(null);

        /*
         * Fetch the updated relations.
         *
         * The effect above detects which animal changed,
         * moves it temporarily to the top,
         * and then restores its previous position.
         */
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
     */
    const categorizedAnimals = orderedAnimalIds
        .map((animalId) => animals.find((animal) => animal.id === animalId))
        .filter((animal): animal is Animal => animal !== undefined)
        .filter((animal) =>
            animalWithCategories.some((relation) => relation.animal_id === animal.id),
        );

    /*
     * If an animal has just changed, make sure it is visually
     * at the top without changing the stored normal order.
     */
    const sortedAnimals = [...categorizedAnimals].sort((animalA, animalB) => {
        if (recentlyChangedAnimalId === animalA.id) {
            return -1;
        }

        if (recentlyChangedAnimalId === animalB.id) {
            return 1;
        }

        return 0;
    });

    const normalizedSearch = normalizeSearch(search);

    const filteredAnimals = sortedAnimals.filter((animal) => {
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
                         * Use the latest relation of this animal
                         * as the visual Relation ID.
                         *
                         * The relation array is ordered by the API,
                         * with the newest relation first.
                         */
                        const lastRelation = animalRelations[0];

                        const relationIndex = animalWithCategories.findIndex(
                            (relation) => relation.id === lastRelation.id,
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
