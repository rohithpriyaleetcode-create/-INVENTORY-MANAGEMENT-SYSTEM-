import axiosClient from './axiosClient';
import { ProductDto } from '../types';

export const productApi = {
  getAll: async () => {
    const response = await axiosClient.get<ProductDto[]>('/api/products');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await axiosClient.get<ProductDto>(`/api/products/${id}`);
    return response.data;
  },
  create: async (data: ProductDto) => {
    const response = await axiosClient.post<ProductDto>('/api/products', data);
    return response.data;
  },
  update: async (id: number, data: ProductDto) => {
    const response = await axiosClient.put<ProductDto>(`/api/products/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    await axiosClient.delete(`/api/products/${id}`);
  },
};
