import axios from 'axios';

const API_URL = 'https://localhost:44391/api'; // Change to your API URL

export const login = async (username, password) => {
    try {
        const response = await axios.post(`${API_URL}/Admin/Login1`, {
            username: username,
            password: password
        });
        return response.data;
    } catch (error) {
        return { status: false, message: error.message };
    }
};

export const getAllAdmins = async () => {
    try {
        const response = await axios.get(`${API_URL}/Admin/GetAllAdmins`);
        return response.data;
    } catch (error) {
        return { status: false, message: error.message };
    }
};

export const addAdmin = async (admin) => {
    try {
        const response = await axios.post(`${API_URL}/Admin/AddAdmin`, admin);
        return response.data;
    } catch (error) {
        return { status: false, message: error.message };
    }
};

export const deleteAdmin = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/Admin/DeleteAdmin/${id}`);
        return response.data;
    } catch (error) {
        return { status: false, message: error.message };
    }
};