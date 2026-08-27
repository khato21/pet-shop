import {toast} from "react-toastify";

const API_URL = "/api/v1/resource";

const getHeaders = (): HeadersInit => ({
    "Content-Type": "application/json",
    "x-bypass-token": import.meta.env.VITE_BYPASS_TOKEN,
});

const formatResourceName = (resource: string): string => {
    return resource
        .split("/")
        .filter(Boolean)
        .map((part) => part.replace(/[-_]/g, " "))
        .join(" ");
};

const getSingularResourceName = (resource: string): string => {
    const resourceName = formatResourceName(resource);

    if (resourceName.endsWith("ies")) {
        return `${resourceName.slice(0, -3)}y`;
    }

    if (resourceName.endsWith("s")) {
        return resourceName.slice(0, -1);
    }

    return resourceName;
};

const getErrorMessage = (
    method: string,
    resource: string,
    id?: string,
): string => {
    const resourceName = getSingularResourceName(resource);

    if (method === "POST") {
        return `Failed to create ${resourceName}.`;
    }

    if (method === "PUT") {
        return `Failed to update ${resourceName}.`;
    }

    if (method === "DELETE") {
        return `Failed to delete ${resourceName}.`;
    }

    return `${method} ${resourceName}${id ? `/${id}` : ""} failed.`;
};

const getSuccessMessage = (method: string, resource: string): string => {
    const resourceName = getSingularResourceName(resource);

    if (method === "POST") {
        return `${resourceName} created successfully.`;
    }

    if (method === "PUT") {
        return `${resourceName} updated successfully.`;
    }

    if (method === "DELETE") {
        return `${resourceName} deleted successfully.`;
    }

    return "Operation completed successfully.";
};

export const get = async <T>(resource: string): Promise<T> => {
    console.trace(`[GET REQUEST] ${resource}`);

    const response = await fetch(`${API_URL}/${resource}`, {
        method: "GET",
        headers: getHeaders(),
    });

    if (!response.ok) {
        throw new Error(`GET ${resource} failed`);
    }

    return response.json();
};

export const getById = async <T>(resource: string, id: string): Promise<T> => {
    console.trace(`[GET BY ID REQUEST] ${resource}/${id}`);

    const response = await fetch(`${API_URL}/${resource}/${id}`, {
        method: "GET",
        headers: getHeaders(),
    });

    if (!response.ok) {
        throw new Error(`GET ${resource}/${id} failed`);
    }

    return response.json();
};

export const create = async <T, B>(resource: string, data: B): Promise<T> => {
    console.trace(`[POST REQUEST] ${resource}`, data);

    try {
        const response = await fetch(`${API_URL}/${resource}`, {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify({
                data: [data],
            }),
        });

        if (!response.ok) {
            throw new Error(getErrorMessage("POST", resource));
        }

        const result = await response.json();

        toast.success(getSuccessMessage("POST", resource));

        return result;
    } catch (error) {
        if (error instanceof Error) {
            toast.error(error.message);
            throw error;
        }

        const message = getErrorMessage("POST", resource);

        toast.error(message);

        throw new Error(message);
    }
};

export const update = async <T, B>(
    resource: string,
    id: string,
    data: B,
): Promise<T> => {
    console.trace(`[PUT REQUEST] ${resource}/${id}`, data);

    try {
        const response = await fetch(`${API_URL}/${resource}/${id}`, {
            method: "PUT",
            headers: getHeaders(),
            body: JSON.stringify({
                data,
            }),
        });

        if (!response.ok) {
            throw new Error(getErrorMessage("PUT", resource, id));
        }

        const result = await response.json();

        toast.success(getSuccessMessage("PUT", resource));

        return result;
    } catch (error) {
        if (error instanceof Error) {
            toast.error(error.message);
            throw error;
        }

        const message = getErrorMessage("PUT", resource, id);

        toast.error(message);

        throw new Error(message);
    }
};

export const remove = async (resource: string, id: string): Promise<void> => {
    console.trace(`[DELETE REQUEST] ${resource}/${id}`);

    try {
        const response = await fetch(`${API_URL}/${resource}/${id}`, {
            method: "DELETE",
            headers: getHeaders(),
        });

        if (!response.ok) {
            throw new Error(getErrorMessage("DELETE", resource, id));
        }

        toast.success(getSuccessMessage("DELETE", resource));
    } catch (error) {
        if (error instanceof Error) {
            toast.error(error.message);
            throw error;
        }

        const message = getErrorMessage("DELETE", resource, id);

        toast.error(message);

        throw new Error(message);
    }
};
