import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../../store";
import type { Animal } from "../../interfaces/animal.interface";

import { updateAnimal } from "../../store/thunks/animalThunks";

import { convertCurrency } from "../../services/currencyService";

import {
  Overlay,
  Modal,
  Title,
  Form,
  Field,
  Label,
  Input,
  Textarea,
  CheckboxField,
  Checkbox,
  CheckboxLabel,
  ErrorMessage,
  Actions,
  CancelButton,
  SubmitButton,
} from "./EditAnimalModal.styles";

interface EditAnimalModalProps {
  animal: Animal;
  onClose: () => void;
  onUpdated: () => void;
}

const EditAnimalModal = ({
  animal,
  onClose,
  onUpdated,
}: EditAnimalModalProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const [name, setName] = useState(animal.name);
  const [priceUSD, setPriceUSD] = useState(String(animal.priceUSD));
  const [priceGEL, setPriceGEL] = useState(String(animal.priceGEL));
  const [description, setDescription] = useState(animal.description);
  const [isPopular, setIsPopular] = useState(animal.isPopular);
  const [stock, setStock] = useState(String(animal.stock));
  const [imageUrl, setImageUrl] = useState(animal.imageUrl);

  const [validationError, setValidationError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [converting, setConverting] = useState(false);

  const conversionTimeoutRef = useRef<number | null>(null);
  const conversionRequestRef = useRef(0);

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

  const validatePrice = (value: string): string => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Price is required.";
    }

    const price = Number(trimmedValue);

    if (!Number.isFinite(price)) {
      return "Price must be a valid number.";
    }

    if (price <= 0) {
      return "Price must be greater than 0.";
    }

    return "";
  };

  const validateStock = (value: string): string => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Stock is required.";
    }

    const stockValue = Number(trimmedValue);

    if (!Number.isFinite(stockValue)) {
      return "Stock must be a number.";
    }

    if (!Number.isInteger(stockValue)) {
      return "Stock must be a whole number.";
    }

    if (stockValue < 0) {
      return "Stock cannot be negative.";
    }

    return "";
  };

  const validateImageUrl = (value: string): string => {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Image URL is required.";
    }

    try {
      new URL(trimmedValue);
      return "";
    } catch {
      return "Please enter a valid image URL.";
    }
  };

  const handleGELChange = (value: string) => {
    setPriceGEL(value);
    setValidationError("");

    if (conversionTimeoutRef.current !== null) {
      window.clearTimeout(conversionTimeoutRef.current);
    }

    const requestId = conversionRequestRef.current + 1;
    conversionRequestRef.current = requestId;

    const amount = Number(value);

    if (!value.trim() || !Number.isFinite(amount) || amount <= 0) {
      setPriceUSD("");
      setConverting(false);
      return;
    }

    setConverting(true);

    conversionTimeoutRef.current = window.setTimeout(async () => {
      try {
        const convertedUSD = await convertCurrency("GEL", "USD", amount);

        if (conversionRequestRef.current !== requestId) {
          return;
        }

        setPriceUSD(Number(convertedUSD.amount.toFixed(2)).toString());
      } catch {
        if (conversionRequestRef.current !== requestId) {
          return;
        }

        setPriceUSD("");
        setValidationError("Failed to convert currency. Please try again.");
      } finally {
        if (conversionRequestRef.current === requestId) {
          setConverting(false);
        }
      }
    }, 500);
  };

  useEffect(() => {
    return () => {
      if (conversionTimeoutRef.current !== null) {
        window.clearTimeout(conversionTimeoutRef.current);
      }

      conversionRequestRef.current += 1;
    };
  }, []);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (converting) {
      setValidationError("Please wait until currency conversion is completed.");
      return;
    }

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();
    const trimmedPriceUSD = priceUSD.trim();
    const trimmedPriceGEL = priceGEL.trim();
    const trimmedStock = stock.trim();
    const trimmedImageUrl = imageUrl.trim();

    const nameError = validateText(trimmedName);

    if (nameError) {
      setValidationError(`Animal name: ${nameError}`);
      return;
    }

    const priceGELError = validatePrice(trimmedPriceGEL);

    if (priceGELError) {
      setValidationError(`Price GEL: ${priceGELError}`);
      return;
    }

    const priceUSDError = validatePrice(trimmedPriceUSD);

    if (priceUSDError) {
      setValidationError(`Price USD: ${priceUSDError}`);
      return;
    }

    const descriptionError = validateText(trimmedDescription);

    if (descriptionError) {
      setValidationError(`Animal description: ${descriptionError}`);
      return;
    }

    const stockError = validateStock(trimmedStock);

    if (stockError) {
      setValidationError(`Stock: ${stockError}`);
      return;
    }

    const imageUrlError = validateImageUrl(trimmedImageUrl);

    if (imageUrlError) {
      setValidationError(imageUrlError);
      return;
    }

    setValidationError("");
    setSubmitting(true);

    try {
      await dispatch(
        updateAnimal({
          id: animal.id,
          animal: {
            name: trimmedName,
            priceUSD: Number(trimmedPriceUSD),
            priceGEL: Number(trimmedPriceGEL),
            description: trimmedDescription,
            isPopular,
            stock: Number(trimmedStock),
            imageUrl: trimmedImageUrl,
          },
        }),
      ).unwrap();

      onUpdated();
    } catch {
      setValidationError("Failed to update animal.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Overlay>
      <Modal>
        <Title>Edit Animal</Title>

        <Form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="edit-animal-name">Name</Label>

            <Input
              id="edit-animal-name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setValidationError("");
              }}
              placeholder="Enter animal name"
            />
          </Field>

          <Field>
            <Label htmlFor="edit-animal-price-gel">Price GEL</Label>

            <Input
              id="edit-animal-price-gel"
              type="number"
              min="0.01"
              step="0.01"
              value={priceGEL}
              onChange={(event) => {
                handleGELChange(event.target.value);
              }}
              placeholder="Enter price in GEL"
            />
          </Field>

          <Field>
            <Label htmlFor="edit-animal-price-usd">Price USD</Label>

            <Input
              id="edit-animal-price-usd"
              type="number"
              value={priceUSD}
              readOnly
              tabIndex={-1}
              aria-readonly="true"
              placeholder="Calculated automatically"
            />
          </Field>

          <Field>
            <Label htmlFor="edit-animal-description">Description</Label>

            <Textarea
              id="edit-animal-description"
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                setValidationError("");
              }}
              placeholder="Enter animal description"
              rows={4}
            />
          </Field>

          <CheckboxField>
            <Checkbox
              id="edit-animal-popular"
              type="checkbox"
              checked={isPopular}
              onChange={(event) => {
                setIsPopular(event.target.checked);
                setValidationError("");
              }}
            />

            <CheckboxLabel htmlFor="edit-animal-popular">
              Popular animal
            </CheckboxLabel>
          </CheckboxField>

          <Field>
            <Label htmlFor="edit-animal-stock">Stock</Label>

            <Input
              id="edit-animal-stock"
              type="number"
              min="0"
              step="1"
              value={stock}
              onChange={(event) => {
                setStock(event.target.value);
                setValidationError("");
              }}
              placeholder="Enter stock quantity"
            />
          </Field>

          <Field>
            <Label htmlFor="edit-animal-image-url">Image URL</Label>

            <Input
              id="edit-animal-image-url"
              type="url"
              value={imageUrl}
              onChange={(event) => {
                setImageUrl(event.target.value);
                setValidationError("");
              }}
              placeholder="Enter image URL"
            />
          </Field>

          {converting && <ErrorMessage>Converting currency...</ErrorMessage>}

          {validationError && <ErrorMessage>{validationError}</ErrorMessage>}

          <Actions>
            <CancelButton type="button" onClick={onClose} disabled={submitting}>
              Cancel
            </CancelButton>

            <SubmitButton type="submit" disabled={submitting || converting}>
              {submitting ? "Updating..." : "Update"}
            </SubmitButton>
          </Actions>
        </Form>
      </Modal>
    </Overlay>
  );
};

export default EditAnimalModal;
