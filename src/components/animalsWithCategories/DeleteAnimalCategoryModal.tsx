import {useDispatch, useSelector} from "react-redux";

import type {AppDispatch, RootState} from "../../store";

import {deleteAnimalWithCategory} from "../../store/thunks/animalWithCategoryThunks";

import {showError} from "../../utils/toast/toast";

import {
    Overlay,
    Modal,
    Title,
    AnimalName,
    CategoryName,
    Actions,
    CancelButton,
    DeleteButton,
    ErrorMessage,
} from "./DeleteAnimalCategoryModal.styles";

interface DeleteAnimalCategoryModalProps {
    relationId: string;
    animalName: string;
    categoryName: string;
    onClose: () => void;
    onDeleted: () => void;
}

const DeleteAnimalCategoryModal = ({
                                       relationId,
                                       animalName,
                                       categoryName,
                                       onClose,
                                       onDeleted,
                                   }: DeleteAnimalCategoryModalProps) => {
    const dispatch = useDispatch<AppDispatch>();

    const {loading, error} = useSelector(
        (state: RootState) => state.animalWithCategories,
    );

    const handleDelete = async () => {
        try {
            await dispatch(deleteAnimalWithCategory(relationId)).unwrap();

            onDeleted();
        } catch {
            const message = error || "Failed to remove animal from category.";

            showError(message);
        }
    };

    return (
        <Overlay>
            <Modal>
                <Title>Remove Animal from Category</Title>

                <AnimalName>{animalName}</AnimalName>

                <CategoryName>{categoryName}</CategoryName>

                {error && <ErrorMessage>{error}</ErrorMessage>}

                <Actions>
                    <CancelButton type="button" onClick={onClose} disabled={loading}>
                        Cancel
                    </CancelButton>

                    <DeleteButton type="button" onClick={handleDelete} disabled={loading}>
                        {loading ? "Removing..." : "Remove"}
                    </DeleteButton>
                </Actions>
            </Modal>
        </Overlay>
    );
};

export default DeleteAnimalCategoryModal;
