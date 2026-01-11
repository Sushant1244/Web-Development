import axios from 'axios';


const BASE_URL = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL
    : 'http://localhost:3000';

const Api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});



const authConfig = () => ({
    headers: {
        authorization: `Bearer ${localStorage.getItem('token') || ''}`,
    },
});


export const createUserApi = (data) => Api.post('/api/user/register', data);
export const loginUserApi = (data) => Api.post('/api/user/login', data);


export const getProducts = () => Api.get('/api/products');
export const getProduct = (id) => Api.get(`/api/products/${id}`);
export const createProduct = (payload) => Api.post('/api/products', payload);
export const updateProduct = (id, payload) => Api.put(`/api/products/${id}`, payload);
export const deleteProduct = (id) => Api.delete(`/api/products/${id}`);

export default Api;