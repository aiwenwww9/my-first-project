'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAdminStore } from '@/store/admin-store';
import { useNotesStore } from '@/store/notes-store';
import { Users, Trash2, Shield, ShieldOff, Search, LogOut, User, Sparkles, RefreshCw } from 'lucide-react';

export default function AdminPage() {
  const router = useRouter();
  const { isLoggedIn, currentUser, logout } = useAdminStore();
  const { users: storeUsers } = useNotesStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | 'admin' | 'user'>('all');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isLoggedIn) {
      router.push('/');
    }
  }, [mounted, isLoggedIn, router]);

  // 过滤用户
  const filteredUsers = storeUsers.filter((user) => {
    const matchesSearch =
      user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleDeleteUser = (userId: string, username: string) => {
    if (confirm(`确定要删除用户 "${username}" 吗？`)) {
      const { users } = useNotesStore.getState();
      const updatedUsers = users.filter((u) => u.id !== userId);
      useNotesStore.setState({ users: updatedUsers } as any);
    }
  };

  const handleToggleRole = (userId: string, currentRole: 'admin' | 'user') => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    const { users } = useNotesStore.getState();
    const updatedUsers = users.map((u) =>
      u.id === userId ? { ...u, role: newRole } : u
    );
    useNotesStore.setState({ users: updatedUsers } as any);
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  if (!mounted) return null;

  if (!isLoggedIn) return null;

  return (
    <div className="min-h-screen bg-slate-900">
      {/* 顶部导航 */}
      <header className="h-16 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 flex items-center justify-between px-6 shadow-lg border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/25">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">
            Note<span className="text-indigo-400">Flow</span>
          </h1>
          <span className="ml-2 px-2 py-0.5 text-xs bg-indigo-500/20 text-indigo-400 rounded-full">
            管理后台
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/"
            className="h-10 px-4 flex items-center gap-2 bg-slate-800/50 border border-slate-700 text-slate-300 rounded-xl hover:bg-slate-700/50 transition-all text-sm"
          >
            笔记应用
          </a>
          <button
            onClick={handleLogout}
            className="h-10 px-4 flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl hover:bg-red-500/20 transition-all text-sm"
          >
            <LogOut className="h-4 w-4" />
            退出
          </button>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="max-w-6xl mx-auto p-6">
        {/* 统计卡片 */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <Users className="h-5 w-5 text-indigo-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{storeUsers.length}</p>
                <p className="text-sm text-slate-400">总用户数</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Shield className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {storeUsers.filter((u) => u.role === 'admin').length}
                </p>
                <p className="text-sm text-slate-400">管理员</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                <User className="h-5 w-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {storeUsers.filter((u) => u.role === 'user').length}
                </p>
                <p className="text-sm text-slate-400">普通用户</p>
              </div>
            </div>
          </div>
        </div>

        {/* 用户列表 */}
        <div className="bg-slate-800/30 border border-slate-700/50 rounded-xl overflow-hidden">
          {/* 搜索和筛选 */}
          <div className="p-4 border-b border-slate-700/50 bg-slate-800/20">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="搜索用户名或邮箱..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-10 pr-4 bg-slate-800/50 border border-slate-600 rounded-lg text-slate-100 placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                />
              </div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value as 'all' | 'admin' | 'user')}
                className="h-10 px-4 bg-slate-800/50 border border-slate-600 rounded-lg text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                <option value="all">全部用户</option>
                <option value="admin">管理员</option>
                <option value="user">普通用户</option>
              </select>
            </div>
          </div>

          {/* 用户表格 */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-700/50">
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-400">用户</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-400">邮箱</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-400">角色</th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-400">注册时间</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-400">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-12">
                      <User className="h-12 w-12 mx-auto text-slate-600 mb-3" />
                      <p className="text-slate-400">暂无用户数据</p>
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
                            <User className="h-4 w-4 text-white" />
                          </div>
                          <span className="font-medium text-white">{user.username}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-300">{user.email}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            user.role === 'admin'
                              ? 'bg-indigo-500/20 text-indigo-400'
                              : 'bg-slate-600/50 text-slate-300'
                          }`}
                        >
                          {user.role === 'admin' ? '管理员' : '用户'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-400 text-sm">
                        {formatDate(user.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleToggleRole(user.id, user.role)}
                            className={`p-2 rounded-lg transition-colors ${
                              user.role === 'admin'
                                ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30'
                                : 'bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white'
                            }`}
                            title={user.role === 'admin' ? '取消管理员' : '设为管理员'}
                          >
                            {user.role === 'admin' ? (
                              <ShieldOff className="h-4 w-4" />
                            ) : (
                              <Shield className="h-4 w-4" />
                            )}
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id, user.username)}
                            className="p-2 rounded-lg bg-slate-700 text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-colors"
                            title="删除用户"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
