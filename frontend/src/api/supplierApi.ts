import axiosClient from './axiosClient';
import { SupplierDto } from '../types';

export const supplierApi = {
  getAll: async () => {
    const response = await axiosClient.get<SupplierDto[]>('/api/suppliers');
    return response.data;
  },
  getById: async (id: number) => {
    const response = await axiosClient.get<SupplierDto>(`/api/suppliers/${id}`);
    return response.data;
  },
  create: async (data: SupplierDto) => {
    const response = await axiosClient.post<SupplierDto>('/api/suppliers', data);
    return response.data;
  },
  update: async (id: number, data: SupplierDto) => {
    const response = await axiosClient.put<SupplierDto>(`/api/suppliers/${id}`, data);
    return response.data;
  },
  delete: async (id: number) => {
    await axiosClient.delete(`/api/suppliers/${id}`);
  },
};
