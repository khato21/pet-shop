import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

import type { AppDispatch } from "../../store";
import { createAnimal } from "../../store/thunks/animalThunks";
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
  ErrorMessage,
  Actions,
  CancelButton,
  SubmitButton,
} from "./CreateAnimalModal.styles";

interface CreateAnimalModalProps {
  onClose: () => void;
  onCreated: () => void;
}

const CreateAnimalModal = ({ onClose, onCreated }: CreateAnimalModalProps) => {
  const dispatch = useDispatch<AppDispatch>();

  const [name, setName] = useState("");
  const [priceUSD, setPriceUSD] = useState("");
  const [priceGEL, setPriceGEL] = useState("");
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isPopular, setIsPopular] = useState(false);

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
    if (!value.trim()) {
      return "Stock is required.";
    }

    const stockValue = Number(value);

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

    const nameError = validateText(name);
    const descriptionError = validateText(description);
    const gelError = validatePrice(priceGEL);
    const usdError = validatePrice(priceUSD);
    const stockError = validateStock(stock);
    const imageError = validateImageUrl(imageUrl);

    if (nameError) {
      setValidationError(`Animal name: ${nameError}`);
      return;
    }

    if (gelError) {
      setValidationError(`Price GEL: ${gelError}`);
      return;
    }

    if (usdError) {
      setValidationError(`Price USD: ${usdError}`);
      return;
    }

    if (descriptionError) {
      setValidationError(`Description: ${descriptionError}`);
      return;
    }

    if (stockError) {
      setValidationError(`Stock: ${stockError}`);
      return;
    }

    if (imageError) {
      setValidationError(`Image URL: ${imageError}`);
      return;
    }

    setValidationError("");
    setSubmitting(true);

    try {
      await dispatch(
        createAnimal({
          name: name.trim(),
          priceUSD: Number(priceUSD),
          priceGEL: Number(priceGEL),
          description: description.trim(),
          isPopular,
          stock: Number(stock),
          imageUrl: imageUrl.trim(),
        }),
      ).unwrap();

      onCreated();
    } catch {
      setValidationError("Failed to create animal.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Overlay>
      <Modal>
        <Title>Create Animal</Title>

        <Form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="animal-name">Name</Label>

            <Input
              id="animal-name"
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
            <Label htmlFor="animal-price-gel">Price GEL</Label>

            <Input
              id="animal-price-gel"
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
            <Label htmlFor="animal-price-usd">Price USD</Label>

            <Input
              id="animal-price-usd"
              type="number"
              value={priceUSD}
              readOnly
              tabIndex={-1}
              aria-readonly="true"
              placeholder="Calculated automatically"
            />
          </Field>

          <Field>
            <Label htmlFor="animal-description">Description</Label>

            <Textarea
              id="animal-description"
              value={description}
              onChange={(event) => {
                setDescription(event.target.value);
                setValidationError("");
              }}
              placeholder="Enter animal description"
              rows={4}
            />
          </Field>

          <Field>
            <Label htmlFor="animal-stock">Stock</Label>

            <Input
              id="animal-stock"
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
            <Label htmlFor="animal-image-url">Image URL</Label>

            <Input
              id="animal-image-url"
              type="url"
              value={imageUrl}
              onChange={(event) => {
                setImageUrl(event.target.value);
                setValidationError("");
              }}
              placeholder="Enter image URL"
            />
          </Field>

          <Field>
            <Label htmlFor="animal-popular">
              <input
                id="animal-popular"
                type="checkbox"
                checked={isPopular}
                onChange={(event) => {
                  setIsPopular(event.target.checked);
                  setValidationError("");
                }}
              />{" "}
              Popular animal
            </Label>
          </Field>

          {converting && <ErrorMessage>Converting currency...</ErrorMessage>}

          {validationError && <ErrorMessage>{validationError}</ErrorMessage>}

          <Actions>
            <CancelButton type="button" onClick={onClose} disabled={submitting}>
              Cancel
            </CancelButton>

            <SubmitButton type="submit" disabled={submitting || converting}>
              {submitting ? "Creating..." : "Create"}
            </SubmitButton>
          </Actions>
        </Form>
      </Modal>
    </Overlay>
  );
};

export default CreateAnimalModal;
