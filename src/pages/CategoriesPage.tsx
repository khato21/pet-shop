import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {useOutletContext} from "react-router-dom";

import type {AppDispatch, RootState} from "../store";
import {getCategories, deleteCategory} from "../store/thunks/categoryThunks";

import CreateCategoryModal from "../components/categories/CreateCategoryModal";
import EditCategoryModal from "../components/categories/EditCategoryModal";

import type {Category} from "../interfaces/category.interface";

import {normalizeSearch} from "../utils/search/normalizeSearch";

import {useWebSocket} from "../hooks/useWebSocket";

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
} from "./CategoriesPage.styles";

interface OutletContext {
    search: string;
}

const CategoriesPage = () => {
    const dispatch = useDispatch<AppDispatch>();

    const {search} = useOutletContext<OutletContext>();

    const {sendMessage} = useWebSocket();

    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

    const [selectedCategory, setSelectedCategory] = useState<Category | null>(
        null,
    );

    const [lastUpdatedCategoryId, setLastUpdatedCategoryId] = useState<
        string | null
    >(null);

    const {categories, loading, error} = useSelector(
        (state: RootState) => state.categories,
    );

    useEffect(() => {
        dispatch(getCategories());
    }, [dispatch]);

    const handleCategoryCreated = () => {
        setIsCreateModalOpen(false);

        sendMessage(
            JSON.stringify({
                type: "RESOURCE_CHANGED",
                source: "ADMIN",
                action: "CREATE",
                resource: "categories",
            }),
        );
    };

    const handleEditClick = (category: Category) => {
        setSelectedCategory(category);
    };

    const handleCategoryUpdated = () => {
        if (selectedCategory) {
            setLastUpdatedCategoryId(selectedCategory.id);

            sendMessage(
                JSON.stringify({
                    type: "RESOURCE_CHANGED",
                    source: "ADMIN",
                    action: "UPDATE",
                    resource: "categories",
                    id: selectedCategory.id,
                }),
            );
        }

        setSelectedCategory(null);
    };

    const handleDeleteClick = async (id: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this category?",
        );

        if (!confirmed) {
            return;
        }

        try {
            await dispatch(deleteCategory(id)).unwrap();

            sendMessage(
                JSON.stringify({
                    type: "RESOURCE_CHANGED",
                    source: "ADMIN",
                    action: "DELETE",
                    resource: "categories",
                    id,
                }),
            );
        } catch {
        }
    };

    const normalizedSearch = normalizeSearch(search);

    const filteredCategories = categories
        .filter((category) => {
            if (!normalizedSearch) {
                return true;
            }

            return (
                normalizeSearch(category.title).includes(normalizedSearch) ||
                normalizeSearch(category.description).includes(normalizedSearch)
            );
        })
        .slice()
        .reverse();

    const sortedCategories = filteredCategories.sort((categoryA, categoryB) => {
        if (lastUpdatedCategoryId === categoryA.id) {
            return -1;
        }

        if (lastUpdatedCategoryId === categoryB.id) {
            return 1;
        }

        return 0;
    });

    if (loading) {
        return "Loading categories...";
    }

    if (error) {
        return error;
    }

    return (
        <Page>
            <Header>
                <Title>Categories</Title>

                <AddButton type="button" onClick={() => setIsCreateModalOpen(true)}>
                    Add Category
                </AddButton>
            </Header>

            {sortedCategories.length === 0 ? (
                <Message>No categories found.</Message>
            ) : (
                <Table>
                    <thead>
                    <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Description</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    {sortedCategories.map((category, index) => (
                        <tr key={category.id}>
                            <td>#{index + 1}</td>

                            <td>{category.title}</td>

                            <td>{category.description}</td>

                            <td>
                                <Actions>
                                    <ActionButton
                                        type="button"
                                        onClick={() => handleEditClick(category)}
                                    >
                                        Edit
                                    </ActionButton>

                                    <DeleteButton
                                        type="button"
                                        onClick={() => handleDeleteClick(category.id)}
                                    >
                                        Delete
                                    </DeleteButton>
                                </Actions>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </Table>
            )}

            {isCreateModalOpen && (
                <CreateCategoryModal
                    onClose={() => setIsCreateModalOpen(false)}
                    onCreated={handleCategoryCreated}
                />
            )}

            {selectedCategory && (
                <EditCategoryModal
                    category={selectedCategory}
                    onClose={() => setSelectedCategory(null)}
                    onUpdated={handleCategoryUpdated}
                />
            )}
        </Page>
    );
};

export default CategoriesPage;
