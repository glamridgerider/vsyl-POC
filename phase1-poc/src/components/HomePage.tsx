import React, { useState } from 'react';
import CalendarView from './CalendarView';
import ListView from './ListView';
import PostEditModal from './PostEditModal';
import { mockPosts, type Post } from '../mockData';

/**
 * HomePage component for main navigation and view switching.
 * Includes Calendar/List view toggle and placeholder for Create Post.
 */
const HomePage: React.FC = () => {
  const [view, setView] = useState<'calendar' | 'list'>('calendar');
  const [showCreate, setShowCreate] = useState(false);
  const [posts, setPosts] = useState<Post[]>(mockPosts);

  const handleCreate = (newPost: Partial<Post>) => {
    setPosts(prev => [
      {
        ...newPost,
        postID: (Math.random() * 1e9).toFixed(0),
      } as Post,
      ...prev,
    ]);
    setShowCreate(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="w-full shadow bg-white py-4 px-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-indigo-700">CMS Calendar</h1>
        <button
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition font-medium"
          onClick={() => setShowCreate(true)}
        >
          + Create New Post
        </button>
      </header>
      <nav className="flex justify-center mt-6 gap-4">
        <button
          className={`px-4 py-2 rounded font-medium transition ${view === 'calendar' ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-600 border border-indigo-200'}`}
          onClick={() => setView('calendar')}
        >
          Calendar View
        </button>
        <button
          className={`px-4 py-2 rounded font-medium transition ${view === 'list' ? 'bg-indigo-600 text-white' : 'bg-white text-indigo-600 border border-indigo-200'}`}
          onClick={() => setView('list')}
        >
          List View
        </button>
      </nav>
      <main className="flex-1 flex flex-col items-center justify-center p-6">
        {view === 'calendar' ? (
          <div className="w-full max-w-4xl">
            <CalendarView posts={posts} setPosts={setPosts} />
          </div>
        ) : (
          <div className="w-full max-w-2xl">
            <ListView posts={posts} setPosts={setPosts} />
          </div>
        )}
      </main>
      {showCreate && (
        <PostEditModal
          mode="create"
          onSave={handleCreate}
          onCancel={() => setShowCreate(false)}
        />
      )}
    </div>
  );
};

export default HomePage;
