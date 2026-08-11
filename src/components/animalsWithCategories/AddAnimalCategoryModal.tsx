import { useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";

import type { AppDispatch, RootState } from "../../store";

import { createAnimalWithCategory } from "../../store/thunks/animalWithCategoryThunks";

import {
  Overlay,
  Modal,
  Title,
  Form,
  Field,
  Label,
  Select,
  ErrorMessage,
  Actions,
  CancelButton,
  SubmitButton,
} from "./AddAnimalCategoryModal.styles";

interface AddAnimalCategoryModalProps {
  onClose: () => void;
  onAdded: () => void;
}

const AddAnimalCategoryModal = ({
  onClose,
  onAdded,
}: AddAnimalCategoryModalProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const { animals } = useSelector((state: RootState) => state.animals);

  const { categories } = useSelector((state: RootState) => state.categories);

  const { animalWithCategories } = useSelector(
    (state: RootState) => state.animalWithCategories,
  );

  const [animalId, setAnimalId] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const [validationError, setValidationError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!animalId) {
      setValidationError("Please select an animal.");
      return;
    }

    if (!categoryId) {
      setValidationError("Please select a category.");
      return;
    }

    const relationAlreadyExists = animalWithCategories.some(
      (relation) =>
        relation.animal_id === animalId && relation.category_id === categoryId,
    );

    if (relationAlreadyExists) {
      setValidationError("This animal is already assigned to this category.");
      return;
    }

    setValidationError("");
    setSubmitting(true);

    try {
      await dispatch(
        createAnimalWithCategory({
          animal_id: animalId,
          category_id: categoryId,
        }),
      ).unwrap();

      onAdded();
    } catch {
      setValidationError("Failed to add animal to category.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Overlay>
      <Modal>
        <Title>Add Animal to Category</Title>

        <Form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="animal-select">Animal</Label>

            <Select
              id="animal-select"
              value={animalId}
              onChange={(event) => {
                setAnimalId(event.target.value);
                setCategoryId("");
                setValidationError("");
              }}
              disabled={submitting}
            >
              <option value="">Select animal</option>

              {animals.map((animal) => (
                <option key={animal.id} value={animal.id}>
                  {animal.name}
                </option>
              ))}
            </Select>
          </Field>

          <Field>
            <Label htmlFor="category-select">Category</Label>

            <Select
              id="category-select"
              value={categoryId}
              onChange={(event) => {
                setCategoryId(event.target.value);
                setValidationError("");
              }}
              disabled={submitting || !animalId}
            >
              <option value="">Select category</option>

              {categories.map((category) => {
                const alreadyAssigned = animalId
                  ? animalWithCategories.some(
                      (relation) =>
                        relation.animal_id === animalId &&
                        relation.category_id === category.id,
                    )
                  : false;

                return (
                  <option
                    key={category.id}
                    value={category.id}
                    disabled={alreadyAssigned}
                  >
                    {category.title}
                    {alreadyAssigned ? " (already assigned)" : ""}
                  </option>
                );
              })}
            </Select>
          </Field>

          {validationError && <ErrorMessage>{validationError}</ErrorMessage>}

          <Actions>
            <CancelButton type="button" onClick={onClose} disabled={submitting}>
              Cancel
            </CancelButton>

            <SubmitButton type="submit" disabled={submitting}>
              {submitting ? "Adding..." : "Add"}
            </SubmitButton>
          </Actions>
        </Form>
      </Modal>
    </Overlay>
  );
};

export default AddAnimalCategoryModal;
