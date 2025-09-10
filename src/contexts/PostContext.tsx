import { createContext, useContext, ReactNode, useState, useCallback } from 'react';
import { Post, PostStatus, ContentType, BlogPost, InstagramPost, FacebookPost } from '../types/post.types';

interface PostContextType {
  posts: Post[];
  view: 'calendar' | 'list';
  setView: (view: 'calendar' | 'list') => void;
  addPost: (post: Omit<Post, 'id' | 'lastModified'>) => void;
  updatePost: (id: string, post: Partial<Post>) => void;
  deletePost: (id: string) => void;
  getPost: (id: string) => Post | undefined;
  filterPosts: (status?: PostStatus, contentType?: ContentType) => Post[];
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const usePost = () => {
  const context = useContext(PostContext);
  if (context === undefined) {
    throw new Error('usePost must be used within a PostProvider');
  }
  return context;
};

interface PostProviderProps {
  children: ReactNode;
}

export const PostProvider = ({ children }: PostProviderProps) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [view, setView] = useState<'calendar' | 'list'>('calendar');

  const addPost = useCallback((post: Omit<Post, 'id' | 'lastModified'>) => {
    const newPost = {
      ...post,
      id: crypto.randomUUID(),
      lastModified: new Date().toISOString(),
    };
    setPosts(prev => [...prev, newPost as Post]);
  }, []);

  const updatePost = useCallback((id: string, updates: Partial<Post>) => {
    setPosts(prev => prev.map(post => {
      if (post.id !== id) return post;
      
      const updated = {
        ...post,
        ...updates,
        lastModified: new Date().toISOString(),
        contentType: updates.contentType || post.contentType
      };
      
      // Ensure type safety by checking contentType
      if (updated.contentType === 'blog') {
        return {
          ...updated,
          subtitle: 'subtitle' in updated ? updated.subtitle : (post as BlogPost).subtitle,
          body: 'body' in updated ? updated.body : (post as BlogPost).body,
          category: 'category' in updated ? updated.category : (post as BlogPost).category,
        } as BlogPost;
      } else if (updated.contentType === 'instagram') {
        return {
          ...updated,
          caption: 'caption' in updated ? updated.caption : (post as InstagramPost).caption,
          imageUrl: 'imageUrl' in updated ? updated.imageUrl : (post as InstagramPost).imageUrl,
        } as InstagramPost;
      } else {
        return {
          ...updated,
          body: 'body' in updated ? updated.body : (post as FacebookPost).body,
          imageUrl: 'imageUrl' in updated ? updated.imageUrl : (post as FacebookPost).imageUrl,
        } as FacebookPost;
      }
    }));
  }, []);

  const deletePost = useCallback((id: string) => {
    setPosts(prev => prev.filter(post => post.id !== id));
  }, []);

  const getPost = useCallback((id: string) => {
    return posts.find(post => post.id === id);
  }, [posts]);

  const filterPosts = useCallback((status?: PostStatus, contentType?: ContentType) => {
    return posts.filter(post => {
      if (status && post.status !== status) return false;
      if (contentType && post.contentType !== contentType) return false;
      return true;
    });
  }, [posts]);

  return (
    <PostContext.Provider value={{
      posts,
      view,
      setView,
      addPost,
      updatePost,
      deletePost,
      getPost,
      filterPosts,
    }}>
      {children}
    </PostContext.Provider>
  );
};

export default PostContext;
