const API_BASE_URL = 'http://localhost:5000/api';


export const fetchPayments = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/payments`);
        if(!response.ok){
            throw new Error("Failed to fetch payments");
        }
        return await response.json();
    } catch (error) {
        console.error(error);
    }
}


export const createPayment = async ({amount, description, date}) => {
    try {
        const response = await fetch(`${API_BASE_URL}/payments`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({amount, description, date})
        });
        if(!response.ok){
            throw new Error("Failed to create payments");
        }
        return await response.json();
    } catch (error) {
        console.error(error);
    }
}


export const updatePayment = async (id, updates) => {
    try {
        const response = await fetch(`${API_BASE_URL}/payments/${id}`, {
            method: "PATCH",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates)
        });
        if(!response.ok){
            throw new Error("Failed to update payments");
        }
        return await response.json();
    } catch (error) {
        console.error(error);
        throw error
    }
}

export const deletePayment = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/payments/${id}`, {
            method: "DELETE",
        });
        if(!response.ok){
            throw new Error("Failed to delete payments");
        }
    } catch (error) {
        console.error(error);
        throw error
    }
}

