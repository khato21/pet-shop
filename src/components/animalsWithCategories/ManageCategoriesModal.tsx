import {useState} from "react";
import {useSelector} from "react-redux";

import type {RootState} from "../../store";
import type {Animal} from "../../interfaces/animal.interface";

import DeleteAnimalCategoryModal from "./DeleteAnimalCategoryModal";

import {
    Overlay,
    Modal,
    Title,
    AnimalName,
    CategoryList,
    CategoryItem,
    CategoryInfo,
    CategoryId,
    CategoryTitle,
    RemoveButton,
    Message,
    ErrorMessage,
    Actions,
    CloseButton,
} from "./ManageCategoriesModal.styles";

interface ManageCategoriesModalProps {
    animal: Animal;
    onClose: () => void;
}

const ManageCategoriesModal = ({
                                   animal,
                                   onClose,
                               }: ManageCategoriesModalProps) => {
    const [selectedRelationId, setSelectedRelationId] = useState<string | null>(
        null,
    );

    const [selectedCategoryName, setSelectedCategoryName] = useState<
        string | null
    >(null);

    const {categories, error: categoriesError} = useSelector(
        (state: RootState) => state.categories,
    );

    const {animalWithCategories, error: relationsError} = useSelector(
        (state: RootState) => state.animalWithCategories,
    );

    const animalRelations = animalWithCategories.filter(
        (relation) => relation.animal_id === animal.id,
    );

    const error = categoriesError || relationsError;

    const handleOpenDeleteModal = (relationId: string, categoryName: string) => {
        setSelectedRelationId(relationId);
        setSelectedCategoryName(categoryName);
    };

    const handleCloseDeleteModal = () => {
        setSelectedRelationId(null);
        setSelectedCategoryName(null);
    };

    const handleDeleted = () => {
        handleCloseDeleteModal();
    };

    return (
        <>
            <Overlay>
                <Modal>
                    <Title>Manage Categories</Title>

                    <AnimalName>{animal.name}</AnimalName>

                    {error ? (
                        <>
                            <ErrorMessage>{error}</ErrorMessage>

                            <Actions>
                                <CloseButton type="button" onClick={onClose}>
                                    Close
                                </CloseButton>
                            </Actions>
                        </>
                    ) : animalRelations.length === 0 ? (
                        <>
                            <Message>No categories assigned.</Message>

                            <Actions>
                                <CloseButton type="button" onClick={onClose}>
                                    Close
                                </CloseButton>
                            </Actions>
                        </>
                    ) : (
                        <>
                            <CategoryList>
                                {animalRelations.map((relation) => {
                                    const category = categories.find(
                                        (item) => item.id === relation.category_id,
                                    );

                                    if (!category) {
                                        return null;
                                    }

                                    const categoryIndex = categories.findIndex(
                                        (item) => item.id === category.id,
                                    );

                                    return (
                                        <CategoryItem key={relation.id}>
                                            <CategoryInfo>
                                                <CategoryId>#{categoryIndex + 1}</CategoryId>

                                                <CategoryTitle>{category.title}</CategoryTitle>
                                            </CategoryInfo>

                                            <RemoveButton
                                                type="button"
                                                onClick={() =>
                                                    handleOpenDeleteModal(relation.id, category.title)
                                                }
                                            >
                                                Remove
                                            </RemoveButton>
                                        </CategoryItem>
                                    );
                                })}
                            </CategoryList>

                            <Actions>
                                <CloseButton type="button" onClick={onClose}>
                                    Close
                                </CloseButton>
                            </Actions>
                        </>
                    )}
                </Modal>
            </Overlay>

            {selectedRelationId && selectedCategoryName && (
                <DeleteAnimalCategoryModal
                    relationId={selectedRelationId}
                    animalName={animal.name}
                    categoryName={selectedCategoryName}
                    onClose={handleCloseDeleteModal}
                    onDeleted={handleDeleted}
                />
            )}
        </>
    );
};

export default ManageCategoriesModal;
