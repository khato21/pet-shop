import {useState} from "react";
import {useDispatch} from "react-redux";

import type {AppDispatch} from "../../store";
import type {Category} from "../../interfaces/category.interface";

import {updateCategory} from "../../store/thunks/categoryThunks";
import {showError} from "../../utils/toast/toast";

import {
    Overlay,
    Modal,
    Title,
    Form,
    Field,
    Label,
    Input,
    Textarea,
    ErrorMessage,
    Actions,
    CancelButton,
    SubmitButton,
} from "./EditCategoryModal.styles";

interface EditCategoryModalProps {
    category: Category;
    onClose: () => void;
    onUpdated: () => void;
}

const EditCategoryModal = ({
                               category,
                               onClose,
                               onUpdated,
                           }: EditCategoryModalProps) => {
    const dispatch = useDispatch<AppDispatch>();

    const [title, setTitle] = useState(category.title);
    const [description, setDescription] = useState(category.description);

    const [validationError, setValidationError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const validateText = (value: string): string => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return "This field is required.";
        }

        if (!/^[a-zA-Zა-ჰ]+(?:[\s-][a-zA-Zა-ჰ]+)*$/.test(trimmedValue)) {
            return "This field must contain only letters, spaces or hyphens.";
        }

        const lettersOnly = trimmedValue.replace(/[\s-]/g, "");

        if (lettersOnly.length < 2) {
            return "This field must contain at least 2 letters.";
        }

        return "";
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        const trimmedTitle = title.trim();
        const trimmedDescription = description.trim();

        const titleError = validateText(trimmedTitle);

        if (titleError) {
            const message = `Category title: ${titleError}`;

            setValidationError(message);
            showError(message);

            return;
        }

        const descriptionError = validateText(trimmedDescription);

        if (descriptionError) {
            const message = `Category description: ${descriptionError}`;

            setValidationError(message);
            showError(message);

            return;
        }

        setValidationError("");
        setSubmitting(true);

        try {
            await dispatch(
                updateCategory({
                    id: category.id,
                    category: {
                        title: trimmedTitle,
                        description: trimmedDescription,
                    },
                }),
            ).unwrap();

            onUpdated();
        } catch {
            const message = "Failed to update category.";

            setValidationError(message);
            showError(message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Overlay>
            <Modal>
                <Title>Edit Category</Title>

                <Form onSubmit={handleSubmit}>
                    <Field>
                        <Label htmlFor="edit-category-title">Title</Label>

                        <Input
                            id="edit-category-title"
                            type="text"
                            value={title}
                            onChange={(event) => {
                                setTitle(event.target.value);
                                setValidationError("");
                            }}
                            placeholder="Enter category title"
                        />
                    </Field>

                    <Field>
                        <Label htmlFor="edit-category-description">Description</Label>

                        <Textarea
                            id="edit-category-description"
                            value={description}
                            onChange={(event) => {
                                setDescription(event.target.value);
                                setValidationError("");
                            }}
                            placeholder="Enter category description"
                            rows={4}
                        />
                    </Field>

                    {validationError && <ErrorMessage>{validationError}</ErrorMessage>}

                    <Actions>
                        <CancelButton type="button" onClick={onClose} disabled={submitting}>
                            Cancel
                        </CancelButton>

                        <SubmitButton type="submit" disabled={submitting}>
                            {submitting ? "Updating..." : "Update"}
                        </SubmitButton>
                    </Actions>
                </Form>
            </Modal>
        </Overlay>
    );
};

export default EditCategoryModal;
