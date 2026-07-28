import axiosClient from './axiosClient';
import { CategoryDto } from '../types';

export const categoryApi = {
  getAll: async () => {
    const response = await axiosClient.get<CategoryDto[]>('/api/categories');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await axiosClient.get<CategoryDto>(`/api/categories/${id}`);
    return response.data;
  },
  create: async (data: CategoryDto) => {
    const response = await axiosClient.post<CategoryDto>('/api/categories', data);
    return response.data;
  },
  update: async (id: number, data: CategoryDto) => {
    const response = await axiosClient.put<CategoryDto>(`/api/categories/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    await axiosClient.delete(`/api/categories/${id}`);
  },
};
