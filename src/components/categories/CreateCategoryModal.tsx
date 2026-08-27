import {useState} from "react";
import {useDispatch} from "react-redux";

import type {AppDispatch} from "../../store";
import {createCategory} from "../../store/thunks/categoryThunks";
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
} from "./CreateCategoryModal.styles";

interface CreateCategoryModalProps {
    onClose: () => void;
    onCreated: () => void;
}

const CreateCategoryModal = ({
                                 onClose,
                                 onCreated,
                             }: CreateCategoryModalProps) => {
    const dispatch = useDispatch<AppDispatch>();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const [titleError, setTitleError] = useState("");
    const [descriptionError, setDescriptionError] = useState("");

    const [submitting, setSubmitting] = useState(false);

    const validateTitle = (value: string): string => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return "Category title is required.";
        }

        if (!/^[a-zA-Zა-ჰ]+(?:[\s-][a-zA-Zა-ჰ]+)*$/.test(trimmedValue)) {
            return "Category title must contain only letters, spaces or hyphens.";
        }

        const lettersOnly = trimmedValue.replace(/[\s-]/g, "");

        if (lettersOnly.length < 2) {
            return "Category title must contain at least 2 letters.";
        }

        return "";
    };

    const validateDescription = (value: string): string => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return "Category description is required.";
        }

        if (!/^[a-zA-Zა-ჰ]+(?:[\s-][a-zA-Zა-ჰ]+)*$/.test(trimmedValue)) {
            return "Category description must contain only letters, spaces or hyphens.";
        }

        const lettersOnly = trimmedValue.replace(/[\s-]/g, "");

        if (lettersOnly.length < 2) {
            return "Category description must contain at least 2 letters.";
        }

        return "";
    };

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();

        const newTitleError = validateTitle(title);
        const newDescriptionError = validateDescription(description);

        setTitleError(newTitleError);
        setDescriptionError(newDescriptionError);

        if (newTitleError) {
            showError(newTitleError);
        }

        if (newDescriptionError) {
            showError(newDescriptionError);
        }

        if (newTitleError || newDescriptionError) {
            return;
        }

        setSubmitting(true);

        try {
            await dispatch(
                createCategory({
                    title: title.trim(),
                    description: description.trim(),
                }),
            ).unwrap();

            onCreated();
        } catch {
            const errorMessage = "Failed to create category.";

            setTitleError(errorMessage);
            showError(errorMessage);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Overlay>
            <Modal>
                <Title>Create Category</Title>

                <Form onSubmit={handleSubmit}>
                    <Field>
                        <Label htmlFor="category-title">Title</Label>

                        <Input
                            id="category-title"
                            type="text"
                            value={title}
                            onChange={(event) => {
                                const value = event.target.value;
                                setTitle(value);
                                setTitleError("");
                            }}
                            placeholder="Enter category title"
                        />

                        {titleError && <ErrorMessage>{titleError}</ErrorMessage>}
                    </Field>

                    <Field>
                        <Label htmlFor="category-description">Description</Label>

                        <Textarea
                            id="category-description"
                            value={description}
                            onChange={(event) => {
                                const value = event.target.value;
                                setDescription(value);
                                setDescriptionError("");
                            }}
                            placeholder="Enter category description"
                            rows={4}
                        />

                        {descriptionError && (
                            <ErrorMessage>{descriptionError}</ErrorMessage>
                        )}
                    </Field>

                    <Actions>
                        <CancelButton type="button" onClick={onClose} disabled={submitting}>
                            Cancel
                        </CancelButton>

                        <SubmitButton type="submit" disabled={submitting}>
                            {submitting ? "Creating..." : "Create"}
                        </SubmitButton>
                    </Actions>
                </Form>
            </Modal>
        </Overlay>
    );
};

export default CreateCategoryModal;
