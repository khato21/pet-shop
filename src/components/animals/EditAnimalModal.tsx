import {useEffect, useRef, useState} from "react";
import {useDispatch} from "react-redux";
import {toast} from "react-toastify";

import type {AppDispatch} from "../../store";
import type {Animal} from "../../interfaces/animal.interface";

import {updateAnimal} from "../../store/thunks/animalThunks";

import {convertCurrency} from "../../services/currencyService";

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
    onUpdated: (animalId: string) => void;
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

    const [submitting, setSubmitting] = useState(false);
    const [converting, setConverting] = useState(false);

    const conversionTimeoutRef = useRef<number | null>(null);
    const conversionRequestRef = useRef(0);

    const validateText = (value: string): string => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return "This field is required.";
        }

        if (!/^[a-zA-Zა-ჰ]+(?:[\s,.'’\-]+[a-zA-Zა-ჰ]+)*[.]?$/.test(trimmedValue)) {
            return "This field must contain only letters, spaces, commas, periods, apostrophes or hyphens.";
        }

        const lettersOnly = trimmedValue.replace(/[\s,.'’\-]/g, "");

        if (lettersOnly.length < 2) {
            return "This field must contain at least 2 letters.";
        }

        return "";
    };

    const validateDescription = (value: string): string => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return "This field is required.";
        }

        if (/[^a-zA-Zა-ჰ\s,.'’\-]/.test(trimmedValue)) {
            return "This field must contain only letters, spaces, commas, periods, apostrophes or hyphens.";
        }

        const lettersOnly = trimmedValue.replace(/[\s,.'’\-]/g, "");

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

        if (price > Number.MAX_SAFE_INTEGER) {
            return "Price is too large.";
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

        if (stockValue > Number.MAX_SAFE_INTEGER) {
            return "Stock is too large.";
        }

        return "";
    };

    /*
     * First checks that the value is a real HTTP/HTTPS URL.
     *
     * Then actually tries to load the URL as an image.
     * This prevents a normal webpage/text URL from being
     * accepted as an image URL.
     */
    const validateImageUrl = async (value: string): Promise<string> => {
        const trimmedValue = value.trim();

        if (!trimmedValue) {
            return "Image URL is required.";
        }

        let parsedUrl: URL;

        try {
            parsedUrl = new URL(trimmedValue);
        } catch {
            return "Please enter a valid image URL.";
        }

        if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
            return "Image URL must use http or https.";
        }

        return new Promise((resolve) => {
            const image = new Image();

            image.onload = () => {
                resolve("");
            };

            image.onerror = () => {
                resolve("The provided URL does not point to a valid image.");
            };

            image.src = trimmedValue;
        });
    };

    const handleGELChange = (value: string) => {
        setPriceGEL(value);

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
                toast.error("Failed to convert currency. Please try again.");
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
            toast.error("Please wait until currency conversion is completed.");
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
            toast.error(`Animal name: ${nameError}`);
            return;
        }

        const priceGELError = validatePrice(trimmedPriceGEL);

        if (priceGELError) {
            toast.error(`Price GEL: ${priceGELError}`);
            return;
        }

        const priceUSDError = validatePrice(trimmedPriceUSD);

        if (priceUSDError) {
            toast.error(`Price USD: ${priceUSDError}`);
            return;
        }

        const descriptionError = validateDescription(trimmedDescription);

        if (descriptionError) {
            toast.error(`Animal description: ${descriptionError}`);
            return;
        }

        const stockError = validateStock(trimmedStock);

        if (stockError) {
            toast.error(`Stock: ${stockError}`);
            return;
        }

        /*
         * The image is checked only after all other validations pass.
         * The URL must not only have URL syntax — it must actually
         * load as an image.
         */
        const imageUrlError = await validateImageUrl(trimmedImageUrl);

        if (imageUrlError) {
            toast.error(`Image URL: ${imageUrlError}`);
            return;
        }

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

            onUpdated(animal.id);
        } catch {
            toast.error("Failed to update animal.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Overlay>
            <Modal>
                <Title>Edit Animal</Title>

                <Form onSubmit={handleSubmit} noValidate>
                    <Field>
                        <Label htmlFor="edit-animal-name">Name</Label>

                        <Input
                            id="edit-animal-name"
                            type="text"
                            value={name}
                            onChange={(event) => {
                                setName(event.target.value);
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
                            }}
                            placeholder="Enter image URL"
                        />
                    </Field>

                    {converting && <ErrorMessage>Converting currency...</ErrorMessage>}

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
