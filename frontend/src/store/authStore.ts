import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';

export interface User {
  username: string;
  role: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  login: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      login: (token: string) => {
        try {
          const decoded: any = jwtDecode(token);
          set({ 
            token, 
            user: { 
              username: decoded.sub, 
              // Usually spring security doesn't put role in standard sub unless we configure it.
              // We'll set a default if not found.
              role: decoded.role || 'ROLE_STAFF' 
            } 
          });
        } catch (e) {
          console.error("Invalid token", e);
        }
      },
      logout: () => set({ token: null, user: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
