'use client';

import { useState, useEffect } from 'react';
import { FileText, Tag, Calendar, MoreVertical, Trash2 } from 'lucide-react';
import { useNotesStore } from '@/store/notes-store';

export default function NoteList() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    notes,
    activeNoteId,
    activeFolderId,
    searchQuery,
    setActiveNote,
    deleteNote,
  } = useNotesStore();

  // 过滤笔记
  const filteredNotes = notes.filter((note) => {
    // 按文件夹过滤
    if (activeFolderId && note.folderId !== activeFolderId) {
      return false;
    }
    // 按搜索关键词过滤
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        note.title.toLowerCase().includes(query) ||
        note.content.toLowerCase().includes(query) ||
        note.tags.some((tag) => tag.toLowerCase().includes(query))
      );
    }
    return true;
  });

  // 按更新时间排序
  const sortedNotes = [...filteredNotes].sort(
    (a, b) => b.updatedAt - a.updatedAt
  );

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);

    if (!mounted) {
      // 服务端渲染时显示固定格式，避免水合错误
      return date.toLocaleDateString('zh-CN');
    }

    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);

    if (days === 0) {
      return date.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
      });
    } else if (days === 1) {
      return '昨天';
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('确定要删除这篇笔记吗？')) {
      deleteNote(id);
    }
  };

  const stripHtml = (html: string) => {
    // 使用正则表达式去除HTML标签
    return html
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ')
      .trim();
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      work: 'bg-blue-100 text-blue-600',
      study: 'bg-green-100 text-green-600',
      life: 'bg-orange-100 text-orange-600',
      creative: 'bg-pink-100 text-pink-600',
      tech: 'bg-purple-100 text-purple-600',
      other: 'bg-slate-100 text-slate-600',
    };
    return colors[category] || colors.other;
  };

  if (sortedNotes.length === 0) {
    return (
      <div className="w-80 border-r border-slate-200/60 bg-white flex items-center justify-center">
        <div className="text-center text-slate-400 px-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-slate-100 flex items-center justify-center">
            <FileText className="h-8 w-8 text-slate-300" />
          </div>
          <p className="text-sm font-medium text-slate-500">暂无笔记</p>
          <p className="text-xs mt-1.5 text-slate-400">点击右上角「新建笔记」开始</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 border-r border-slate-200/60 bg-white overflow-y-auto shrink-0">
      <div className="p-3">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="text-sm font-semibold text-slate-700">
            {searchQuery ? `搜索结果 (${sortedNotes.length})` : '笔记列表'}
          </h2>
        </div>

        <div className="space-y-2">
          {sortedNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => setActiveNote(note.id)}
              className={`group p-3.5 rounded-xl cursor-pointer transition-all duration-200 ${
                activeNoteId === note.id
                  ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200/60 shadow-md shadow-indigo-500/10'
                  : 'bg-white border border-slate-100 hover:border-slate-200 hover:shadow-md hover:shadow-slate-200/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-semibold text-sm text-slate-800 truncate flex-1 leading-snug">
                  {note.title || '无标题'}
                </h3>
                <button
                  onClick={(e) => handleDelete(note.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-50 text-slate-300 hover:text-red-500 transition-all shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                {note.content ? stripHtml(note.content).slice(0, 100) : '暂无内容...'}
              </p>

              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {note.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 rounded-md text-xs font-medium text-slate-600"
                    >
                      <Tag className="h-2.5 w-2.5" />
                      {tag}
                    </span>
                  ))}
                  {note.tags.length > 2 && (
                    <span className="text-xs text-slate-400 font-medium">
                      +{note.tags.length - 2}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <Calendar className="h-3 w-3" />
                  {formatDate(note.updatedAt)}
                </div>
              </div>

              {/* 分类标签 */}
              <div className="mt-2">
                <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-medium ${getCategoryColor(note.category)}`}>
                  {note.category === 'work' && '工作'}
                  {note.category === 'study' && '学习'}
                  {note.category === 'life' && '生活'}
                  {note.category === 'creative' && '创意'}
                  {note.category === 'tech' && '技术'}
                  {note.category === 'other' && '其他'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
