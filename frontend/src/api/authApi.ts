import axiosClient from './axiosClient';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  role: string;
}

export const authApi = {
  login: async (data: LoginRequest) => {
    const response = await axiosClient.post('/api/auth/login', data);
    return response.data;
  },
  register: async (data: RegisterRequest) => {
    const response = await axiosClient.post('/api/auth/register', data);
    return response.data;
  },
};
