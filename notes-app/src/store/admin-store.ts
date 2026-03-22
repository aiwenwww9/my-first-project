import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { useNotesStore } from './notes-store';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  password?: string;
  role: 'admin' | 'user';
  createdAt: number;
}

interface AdminState {
  isLoggedIn: boolean;
  currentUser: User | null;

  login: (username: string, password: string) => boolean;
  logout: () => void;
  deleteUser: (userId: string) => void;
  updateUserRole: (userId: string, role: 'admin' | 'user') => void;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      currentUser: null,

      login: (username, password) => {
        // 检查默认管理员账号
        if (username === 'admin' && password === 'admin123') {
          const adminUser: User = {
            id: 'admin-1',
            username: 'admin',
            email: 'admin@noteflow.com',
            role: 'admin',
            createdAt: Date.now(),
          };
          set({ isLoggedIn: true, currentUser: adminUser });
          return true;
        }

        // 检查用户列表中的管理员
        const notesStore = useNotesStore.getState();
        const user = notesStore.users.find(
          (u) => u.username === username && u.role === 'admin'
        );

        if (user && user.password === password) {
          set({ isLoggedIn: true, currentUser: user });
          return true;
        }
        return false;
      },

      logout: () => set({ isLoggedIn: false, currentUser: null }),

      deleteUser: (userId) => {
        const notesStore = useNotesStore.getState();
        // 从 notes-store 中删除用户
        const updatedUsers = notesStore.users.filter((u) => u.id !== userId);
        // 注意：notes-store 没有 deleteUser 方法，需要更新 notes
        useNotesStore.setState({ users: updatedUsers } as any);
      },

      updateUserRole: (userId, role) => {
        const notesStore = useNotesStore.getState();
        const updatedUsers = notesStore.users.map((u) =>
          u.id === userId ? { ...u, role } : u
        );
        useNotesStore.setState({ users: updatedUsers } as any);
      },
    }),
    {
      name: 'notes-admin-storage',
    }
  )
);
