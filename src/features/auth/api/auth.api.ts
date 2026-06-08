
import apiClient from '../../../lib/api-client';
import type { AuthResponse, LoginCredentials, StoredAuthData } from '../types/auth.types';

const STORAGE_KEY = 'reportman_auth';

export const authApi = {
  signIn: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/api/auth/sign-in', credentials);
    return data;
  },

  storeAuthData: (data: AuthResponse): void => {
    const storedData: StoredAuthData = {
      accessToken: data.accessToken,
      user: {
        id: data.user.id,
        username: data.user.username,
        city: data.user.city,
      },
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storedData));
  },

  getAuthData: (): StoredAuthData | null => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  },

  clearAuthData: (): void => {
    localStorage.removeItem(STORAGE_KEY);
  },
};
