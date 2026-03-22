import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Note {
  id: string;
  title: string;
  content: string;
  markdown: string;
  folderId: string | null;
  tags: string[];
  category: string;
  createdAt: number;
  updatedAt: number;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  order: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  password?: string;
  role: 'admin' | 'user';
  createdAt: number;
}

interface NotesState {
  notes: Note[];
  folders: Folder[];
  activeNoteId: string | null;
  activeFolderId: string | null;
  editorMode: 'rich' | 'markdown';
  searchQuery: string;
  isLoggedIn: boolean;
  currentUser: User | null;
  users: User[];

  // Actions
  setActiveNote: (id: string | null) => void;
  setActiveFolder: (id: string | null) => void;
  setEditorMode: (mode: 'rich' | 'markdown') => void;
  setSearchQuery: (query: string) => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  register: (username: string, email: string, password: string) => boolean;
  changePassword: (oldPassword: string, newPassword: string) => boolean;
  deleteUser: (userId: string) => void;
  updateUserRole: (userId: string, role: 'admin' | 'user') => void;

  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  addFolder: (folder: Omit<Folder, 'id'>) => void;
  updateFolder: (id: string, updates: Partial<Folder>) => void;
  deleteFolder: (id: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 15);

export const useNotesStore = create<NotesState>()(
  persist(
    (set, get) => ({
      notes: [
        {
          id: '1',
          title: '欢迎使用笔记应用',
          content: '<p>欢迎使用这款高级笔记应用！</p><p>你可以在这里记录想法、整理资料。</p>',
          markdown: '# 欢迎使用笔记应用\n\n欢迎使用这款高级笔记应用！\n\n你可以在这里记录想法、整理资料。',
          folderId: null,
          tags: ['欢迎', '指南'],
          category: 'other',
          createdAt: Date.now() - 86400000,
          updatedAt: Date.now() - 86400000,
        },
        {
          id: '2',
          title: '工作日志',
          content: '<p>今天完成了以下工作：</p><ul><li>完成项目A的代码审查</li><li>更新文档</li></ul>',
          markdown: '# 工作日志\n\n今天完成了以下工作：\n\n- 完成项目A的代码审查\n- 更新文档',
          folderId: 'folder-1',
          tags: ['工作', '日志'],
          category: 'work',
          createdAt: Date.now() - 43200000,
          updatedAt: Date.now() - 43200000,
        },
        {
          id: '3',
          title: '学习笔记 - React',
          content: '<p>React Hooks 使用技巧：</p><ul><li>useState: 状态管理</li><li>useEffect: 副作用</li><li>useMemo: 性能优化</li></ul>',
          markdown: '# 学习笔记 - React\n\nReact Hooks 使用技巧：\n\n- useState: 状态管理\n- useEffect: 副作用\n- useMemo: 性能优化',
          folderId: 'folder-2',
          tags: ['学习', 'React', '前端'],
          category: 'study',
          createdAt: Date.now() - 21600000,
          updatedAt: Date.now() - 21600000,
        },
      ],
      folders: [
        { id: 'folder-1', name: '工作', parentId: null, order: 0 },
        { id: 'folder-2', name: '学习', parentId: null, order: 1 },
        { id: 'folder-3', name: '生活', parentId: null, order: 2 },
      ],
      activeNoteId: null,
      activeFolderId: null,
      editorMode: 'rich',
      searchQuery: '',
      isLoggedIn: false,
      currentUser: null,
      users: [],

      setActiveNote: (id) => set({ activeNoteId: id }),
      setActiveFolder: (id) => set({ activeFolderId: id, activeNoteId: null }),
      setEditorMode: (mode) => set({ editorMode: mode }),
      setSearchQuery: (query) => set({ searchQuery: query }),

      addNote: (note) => set((state) => ({
        notes: [
          {
            ...note,
            id: generateId(),
            createdAt: Date.now(),
            updatedAt: Date.now(),
          },
          ...state.notes,
        ],
      })),

      updateNote: (id, updates) => set((state) => ({
        notes: state.notes.map((note) =>
          note.id === id ? { ...note, ...updates, updatedAt: Date.now() } : note
        ),
      })),

      deleteNote: (id) => set((state) => ({
        notes: state.notes.filter((note) => note.id !== id),
        activeNoteId: state.activeNoteId === id ? null : state.activeNoteId,
      })),

      addFolder: (folder) => set((state) => ({
        folders: [
          ...state.folders,
          { ...folder, id: generateId() },
        ],
      })),

      updateFolder: (id, updates) => set((state) => ({
        folders: state.folders.map((folder) =>
          folder.id === id ? { ...folder, ...updates } : folder
        ),
      })),

      deleteFolder: (id) => set((state) => ({
        folders: state.folders.filter((folder) => folder.id !== id),
        notes: state.notes.map((note) =>
          note.folderId === id ? { ...note, folderId: null } : note
        ),
        activeFolderId: state.activeFolderId === id ? null : state.activeFolderId,
      })),

      login: (username, password) => {
        // 简单演示登录（实际应调用后端API）
        if (username && password) {
          const user: User = {
            id: generateId(),
            username,
            email: `${username}@example.com`,
            role: 'user',
            createdAt: Date.now(),
          };
          set({ isLoggedIn: true, currentUser: user });
          return true;
        }
        return false;
      },

      logout: () => set({ isLoggedIn: false, currentUser: null }),

      register: (username, email, password) => {
        // 简单演示注册（实际应调用后端API）
        if (username && email && password) {
          const user: User = {
            id: generateId(),
            username,
            email,
            password,
            role: 'user',
            createdAt: Date.now(),
          };
          set((state) => ({
            isLoggedIn: true,
            currentUser: user,
            users: [...state.users, user],
          }));
          return true;
        }
        return false;
      },

      changePassword: (oldPassword, newPassword) => {
        const state = get();
        if (!state.currentUser) return false;

        // 验证旧密码（演示版本简单检查）
        const storedPassword = state.currentUser.password || '';
        if (oldPassword !== storedPassword && storedPassword !== '') {
          return false;
        }

        // 更新密码
        set({
          currentUser: {
            ...state.currentUser,
            password: newPassword,
          },
        });
        return true;
      },

      deleteUser: (userId) => set((state) => ({
        users: state.users.filter((u) => u.id !== userId),
      })),

      updateUserRole: (userId, role) => set((state) => ({
        users: state.users.map((u) =>
          u.id === userId ? { ...u, role } : u
        ),
      })),
    }),
    {
      name: 'notes-storage',
    }
  )
);
