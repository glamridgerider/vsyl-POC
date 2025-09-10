import React, { useState } from 'react';
import type { Post, ContentType, PostStatus } from '../mockData';
import { blogCategories } from '../mockData';

interface PostEditModalProps {
  initialPost?: Partial<Post>;
  onSave: (post: Partial<Post>) => void;
  onCancel: () => void;
  mode: 'create' | 'edit';
}

const defaultState: Partial<Post> = {
  postStatus: 'Draft',
  postTitle: '',
  postSubTitle: '',
  postCategory: '',
  postImage: '',
  postBody: '',
  postPublishDate: '',
  contentType: 'Blog',
};

const PostEditModal: React.FC<PostEditModalProps> = ({ initialPost, onSave, onCancel, mode }) => {
  const [form, setForm] = useState<Partial<Post>>({ ...defaultState, ...initialPost });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.postTitle || !form.contentType || !form.postPublishDate) {
      setError('Title, Content Type, and Publish Date are required.');
      return;
    }
    setError('');
    onSave(form);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <form onSubmit={handleSubmit} style={{
        background: 'rgba(255,255,255,0.95)', color: '#1e293b', borderRadius: '0.75rem', boxShadow: '0 10px 40px rgba(0,0,0,0.2)', width: '100%', maxWidth: '32rem', maxHeight: '90vh', overflowY: 'auto', padding: '1.5rem', position: 'relative', display: 'flex', flexDirection: 'column',
      }}>
        <button type="button" style={{ position: 'absolute', top: 8, right: 12, fontSize: 28, color: '#888', background: 'none', border: 'none', cursor: 'pointer' }} onClick={onCancel} aria-label="Close">×</button>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 8 }}>{mode === 'edit' ? 'Edit Post' : 'Create New Post'}</h2>
        <input name="postTitle" placeholder="Title" value={form.postTitle || ''} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} required />
        <input name="postSubTitle" placeholder="Subtitle" value={form.postSubTitle || ''} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
        <select name="contentType" value={form.contentType || 'Blog'} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} required>
          <option value="Blog">Blog</option>
          <option value="Instagram">Instagram</option>
          <option value="Facebook">Facebook</option>
        </select>
        {form.contentType === 'Blog' && (
          <select name="postCategory" value={form.postCategory || ''} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc' }}>
            <option value="">Select Category</option>
            {blogCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        )}
        <input name="postImage" placeholder="Image URL" value={form.postImage || ''} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} />
        <textarea name="postBody" placeholder="Body" value={form.postBody || ''} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc', minHeight: 80 }} />
        <input name="postPublishDate" type="datetime-local" value={form.postPublishDate ? form.postPublishDate.slice(0, 16) : ''} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc' }} required />
        <select name="postStatus" value={form.postStatus || 'Draft'} onChange={handleChange} style={{ marginBottom: 8, padding: 8, borderRadius: 6, border: '1px solid #ccc' }}>
          <option value="Draft">Draft</option>
          <option value="Published">Published</option>
        </select>
        {error && <div style={{ color: '#ef4444', marginBottom: 8 }}>{error}</div>}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 }}>
          <button type="submit" style={{ background: '#4f46e5', color: 'white', padding: '0.5rem 1rem', borderRadius: 6, border: 'none', fontWeight: 500, cursor: 'pointer' }}>{mode === 'edit' ? 'Save Changes' : 'Create Post'}</button>
          <button type="button" style={{ background: '#e5e7eb', color: '#334155', padding: '0.5rem 1rem', borderRadius: 6, border: 'none', fontWeight: 500, cursor: 'pointer' }} onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default PostEditModal;
