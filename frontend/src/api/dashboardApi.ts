import axiosClient from './axiosClient';
import { DashboardDto } from '../types';

export const dashboardApi = {
  getSummary: async () => {
    const response = await axiosClient.get<DashboardDto>('/api/reports/dashboard');
    return response.data;
  },
};
