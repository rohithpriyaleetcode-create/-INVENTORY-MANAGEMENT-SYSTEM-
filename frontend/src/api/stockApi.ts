import axiosClient from './axiosClient';
import { StockRequestDto, StockTransactionDto } from '../types';

export const stockApi = {
  stockIn: async (data: StockRequestDto) => {
    const response = await axiosClient.post<StockTransactionDto>('/api/stock/in', data);
    return response.data;
  },
  stockOut: async (data: StockRequestDto) => {
    const response = await axiosClient.post<StockTransactionDto>('/api/stock/out', data);
    return response.data;
  },
  getHistory: async (productId: number) => {
    const response = await axiosClient.get<StockTransactionDto[]>(`/api/stock/history/${productId}`);
    return response.data;
  },
};
