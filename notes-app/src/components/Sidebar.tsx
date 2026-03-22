'use client';

import { useState } from 'react';
import { Folder, FolderOpen, Plus, Trash2, FileText, ChevronRight, Inbox } from 'lucide-react';
import { useNotesStore } from '@/store/notes-store';

export default function Sidebar() {
  const {
    folders,
    activeFolderId,
    setActiveFolder,
    addFolder,
    deleteFolder,
    notes,
  } = useNotesStore();

  const [isAddingFolder, setIsAddingFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const allNotesCount = notes.length;
  const uncategorizedCount = notes.filter((n) => !n.folderId).length;
  const folderNotesCount = (folderId: string) =>
    notes.filter((n) => n.folderId === folderId).length;

  const handleAddFolder = () => {
    if (newFolderName.trim()) {
      addFolder({ name: newFolderName.trim(), parentId: null, order: folders.length });
      setNewFolderName('');
      setIsAddingFolder(false);
    }
  };

  const handleDeleteFolder = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('确定要删除这个文件夹吗？')) {
      deleteFolder(id);
    }
  };

  return (
    <aside className="w-60 bg-slate-50 border-r border-slate-200/60 flex flex-col shrink-0">
      {/* 全部笔记选项 */}
      <div className="p-3">
        <button
          onClick={() => setActiveFolder(null)}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
            activeFolderId === null
              ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/25'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Inbox className="h-4 w-4" />
            <span>全部笔记</span>
          </div>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            activeFolderId === null ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
          }`}>
            {allNotesCount}
          </span>
        </button>
      </div>

      {/* 文件夹列表 */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        <div className="flex items-center justify-between px-3 py-2 mb-1">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            文件夹
          </span>
          <button
            onClick={() => setIsAddingFolder(true)}
            className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 新建文件夹输入框 */}
        {isAddingFolder && (
          <div className="px-2 py-2 mb-1">
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleAddFolder();
                if (e.key === 'Escape') setIsAddingFolder(false);
              }}
              onBlur={() => {
                if (!newFolderName.trim()) setIsAddingFolder(false);
              }}
              placeholder="文件夹名称"
              autoFocus
              className="w-full px-3 py-2 text-sm bg-white border border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
            />
          </div>
        )}

        <div className="space-y-1">
          {folders.map((folder) => (
            <div
              key={folder.id}
              onClick={() => setActiveFolder(folder.id)}
              className={`group flex items-center justify-between px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-all ${
                activeFolderId === folder.id
                  ? 'bg-white shadow-md border border-slate-200/60'
                  : 'hover:bg-white/60 hover:shadow-sm border border-transparent'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                {activeFolderId === folder.id ? (
                  <FolderOpen className="h-4 w-4 text-indigo-500 shrink-0" />
                ) : (
                  <Folder className="h-4 w-4 text-slate-400 shrink-0" />
                )}
                <span className="truncate font-medium text-slate-700">{folder.name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-slate-400 font-medium">
                  {folderNotesCount(folder.id)}
                </span>
                <button
                  onClick={(e) => handleDeleteFolder(folder.id, e)}
                  className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-red-50 text-slate-400 hover:text-red-500 transition-all"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {folders.length === 0 && !isAddingFolder && (
          <div className="text-center py-8 text-slate-400">
            <Folder className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-xs">暂无文件夹</p>
          </div>
        )}
      </div>

      {/* 底部统计 */}
      <div className="p-4 border-t border-slate-200/60">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>共 {allNotesCount} 篇笔记</span>
        </div>
      </div>
    </aside>
  );
}
