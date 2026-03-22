'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Type, FileCode, Tag, X, MessageSquare, Wand2 } from 'lucide-react';
import { useNotesStore, type Note } from '@/store/notes-store';
import RichTextEditor from './RichTextEditor';
import MarkdownEditor from './MarkdownEditor';

export default function EditorPanel() {
  const {
    notes,
    activeNoteId,
    editorMode,
    setEditorMode,
    updateNote,
  } = useNotesStore();

  const [localTitle, setLocalTitle] = useState('');
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const activeNote = notes.find((n) => n.id === activeNoteId);

  useEffect(() => {
    if (activeNote) {
      setLocalTitle(activeNote.title);
    }
  }, [activeNoteId]);

  if (!activeNote) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shadow-xl shadow-indigo-500/10">
            <Wand2 className="h-12 w-12 text-indigo-400" />
          </div>
          <p className="text-xl font-semibold text-slate-700">选择或创建一篇笔记</p>
          <p className="text-sm text-slate-400 mt-2">开始你的创作之旅</p>
        </div>
      </div>
    );
  }

  const handleTitleChange = (title: string) => {
    setLocalTitle(title);
    updateNote(activeNote.id, { title });
  };

  const handleContentChange = (content: string) => {
    updateNote(activeNote.id, {
      content,
      markdown: convertHtmlToMarkdown(content),
    });
  };

  const handleMarkdownChange = (markdown: string) => {
    updateNote(activeNote.id, {
      markdown,
      content: convertMarkdownToHtml(markdown),
    });
  };

  // 模拟AI标签建议
  const handleAiSuggest = async () => {
    setIsAiLoading(true);
    // 模拟AI分析延迟
    await new Promise((resolve) => setTimeout(resolve, 800));

    const mockTags = ['工作', '学习', '项目', '技术', '生活', 'React', 'TypeScript', 'AI'];
    const randomTags = mockTags
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.floor(Math.random() * 3) + 2);
    setSuggestedTags(randomTags);
    setShowAiPanel(true);
    setIsAiLoading(false);
  };

  const addTag = (tag: string) => {
    if (!activeNote.tags.includes(tag)) {
      updateNote(activeNote.id, {
        tags: [...activeNote.tags, tag],
      });
    }
    setSuggestedTags(suggestedTags.filter((t) => t !== tag));
  };

  const removeTag = (tag: string) => {
    updateNote(activeNote.id, {
      tags: activeNote.tags.filter((t) => t !== tag),
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* 顶部操作栏 */}
      <div className="flex items-center justify-between p-4 border-b border-slate-100">
        <input
          type="text"
          value={localTitle}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="笔记标题"
          className="flex-1 text-2xl font-bold text-slate-800 bg-transparent border-none focus:outline-none placeholder:text-slate-300"
        />

        <div className="flex items-center gap-3">
          {/* 编辑模式切换 */}
          <div className="flex items-center bg-slate-100 rounded-xl p-1">
            <button
              onClick={() => setEditorMode('rich')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                editorMode === 'rich'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Type className="h-4 w-4" />
              富文本
            </button>
            <button
              onClick={() => setEditorMode('markdown')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                editorMode === 'markdown'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <FileCode className="h-4 w-4" />
              Markdown
            </button>
          </div>

          {/* AI建议按钮 */}
          <button
            onClick={handleAiSuggest}
            disabled={isAiLoading}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 text-white rounded-xl text-sm font-medium hover:from-violet-600 hover:via-purple-600 hover:to-fuchsia-600 transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isAiLoading ? (
              <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            AI助手
          </button>
        </div>
      </div>

      {/* 标签栏 */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-slate-100 bg-slate-50/50">
        <Tag className="h-4 w-4 text-slate-400" />
        <div className="flex items-center gap-2 flex-wrap">
          {activeNote.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 rounded-lg text-sm font-medium"
            >
              {tag}
              <button
                onClick={() => removeTag(tag)}
                className="hover:text-red-500 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
          {activeNote.tags.length === 0 && (
            <span className="text-sm text-slate-400">暂无标签，点击AI助手添加推荐标签</span>
          )}
        </div>
      </div>

      {/* AI建议面板 */}
      {showAiPanel && (
        <div className="px-5 py-4 border-b bg-gradient-to-r from-violet-50 via-purple-50 to-fuchsia-50">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-r from-violet-500 to-purple-500 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-semibold text-slate-700">AI推荐标签</span>
            </div>
            <button
              onClick={() => setShowAiPanel(false)}
              className="p-1.5 rounded-lg hover:bg-white/50 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {suggestedTags.length > 0 ? (
              suggestedTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => addTag(tag)}
                  className="px-3 py-1.5 bg-white border border-violet-200 rounded-lg text-sm font-medium text-violet-700 hover:bg-violet-50 hover:border-violet-300 transition-all shadow-sm"
                >
                  + {tag}
                </button>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                暂无推荐，请输入更多内容
              </span>
            )}
          </div>
        </div>
      )}

      {/* 编辑器区域 */}
      <div className="flex-1 overflow-hidden">
        {editorMode === 'rich' ? (
          <RichTextEditor
            content={activeNote.content}
            onChange={handleContentChange}
          />
        ) : (
          <MarkdownEditor
            value={activeNote.markdown}
            onChange={handleMarkdownChange}
          />
        )}
      </div>
    </div>
  );
}

// 简单的HTML转Markdown转换器
function convertHtmlToMarkdown(html: string): string {
  return html
    .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n')
    .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n')
    .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n')
    .replace(/<strong>(.*?)<\/strong>/gi, '**$1**')
    .replace(/<b>(.*?)<\/b>/gi, '**$1**')
    .replace(/<em>(.*?)<\/em>/gi, '*$1*')
    .replace(/<i>(.*?)<\/i>/gi, '*$1*')
    .replace(/<ul[^>]*>/gi, '\n')
    .replace(/<\/ul>/gi, '\n')
    .replace(/<ol[^>]*>/gi, '\n')
    .replace(/<\/ol>/gi, '\n')
    .replace(/<li[^>]*>(.*?)<\/li>/gi, '- $1\n')
    .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<blockquote[^>]*>(.*?)<\/blockquote>/gi, '> $1\n')
    .replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`')
    .replace(/<pre[^>]*>(.*?)<\/pre>/gi, '```\n$1\n```\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();
}

// 简单的Markdown转HTML转换器
function convertMarkdownToHtml(markdown: string): string {
  return markdown
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/^\- (.*$)/gim, '<li>$1</li>')
    .replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>')
    .replace(/^> (.*$)/gim, '<blockquote>$1</blockquote>')
    .replace(/`(.*?)`/gim, '<code>$1</code>')
    .replace(/\n/gim, '<br>');
}
