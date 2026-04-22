import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null, 
  token: localStorage.getItem('token') || null,
  
  setAuth: (user, token) => {
    localStorage.setItem('token', token);
    set({ user, token });
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },

  initializeAuth: () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const role = payload.role;
        const userId = payload.userId;
        const email = payload.email;
        const name = payload.name;
        set({ user: { id: userId, email, name, role }, token });
      } catch (err) {
        localStorage.removeItem('token');
        set({ user: null, token: null });
      }
    }
  }
}));
