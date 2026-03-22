'use client';

import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import NoteList from '@/components/NoteList';
import EditorPanel from '@/components/EditorPanel';
import LoginPage from '@/components/LoginPage';
import { useNotesStore } from '@/store/notes-store';

export default function Home() {
  const { isLoggedIn } = useNotesStore();

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <NoteList />
        <EditorPanel />
      </div>
    </div>
  );
}
