'use client';

import { Search, Plus, User, Sparkles, LogOut, ChevronDown, Lock } from 'lucide-react';
import { useNotesStore } from '@/store/notes-store';
import { useState } from 'react';
import ChangePasswordModal from '@/components/ChangePasswordModal';

export default function Navbar() {
  const { searchQuery, setSearchQuery, addNote, currentUser, logout } = useNotesStore();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const handleNewNote = () => {
    addNote({
      title: '无标题笔记',
      content: '',
      markdown: '',
      folderId: null,
      tags: [],
      category: 'other',
    });
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
  };

  const handleOpenPasswordModal = () => {
    setShowUserMenu(false);
    setShowPasswordModal(true);
  };

  return (
    <header className="h-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 flex items-center justify-between px-6 shrink-0 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/25">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">
          Note<span className="text-indigo-400">Flow</span>
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 group-focus-within:text-indigo-400 transition-colors" />
          <input
            type="text"
            placeholder="搜索笔记..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-72 pl-10 pr-4 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all backdrop-blur-sm"
          />
        </div>

        <button
          onClick={handleNewNote}
          className="h-10 px-4 flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transform hover:scale-105 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          <span className="text-sm font-medium">新建笔记</span>
        </button>

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="h-10 flex items-center gap-2 px-2 rounded-xl bg-slate-800/50 border border-slate-700 hover:bg-slate-700/50 hover:border-slate-600 transition-all"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm text-slate-300">{currentUser?.username}</span>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-700">
                <p className="text-sm font-medium text-white">{currentUser?.username}</p>
                <p className="text-xs text-slate-400">{currentUser?.email}</p>
              </div>
              <button
                onClick={handleOpenPasswordModal}
                className="w-full px-4 py-3 flex items-center gap-2 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors"
              >
                <Lock className="h-4 w-4" />
                <span>修改密码</span>
              </button>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-3 flex items-center gap-2 text-sm text-slate-300 hover:bg-slate-700/50 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span>退出登录</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <ChangePasswordModal
        isOpen={showPasswordModal}
        onClose={() => setShowPasswordModal(false)}
      />
    </header>
  );
}
