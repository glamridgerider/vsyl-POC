import React from 'react';
import type { Post } from '../mockData';

interface PostDetailModalProps {
  post: Post;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

const PostDetailModal: React.FC<PostDetailModalProps> = ({ post, onClose, onEdit, onDelete }) => {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      background: 'rgba(0,0,0,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        background: 'rgba(255,255,255,0.85)',
        color: '#1e293b', // slate-800
        borderRadius: '0.75rem',
        boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
        width: '100%',
        maxWidth: '32rem',
        maxHeight: '90vh',
        overflowY: 'auto',
        padding: '1.5rem',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
      }}>
        <button
          style={{ position: 'absolute', top: 8, right: 12, fontSize: 28, color: '#888', background: 'none', border: 'none', cursor: 'pointer' }}
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 8 }}>{post.postTitle}</h2>
        <div style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: 8 }}>{post.postStatus} • {post.contentType} • {new Date(post.postPublishDate).toLocaleString()}</div>
        {post.postImage && (
          <img src={post.postImage} alt="Post" style={{ width: '100%', height: 192, objectFit: 'cover', borderRadius: 8, marginBottom: 16 }} />
        )}
        {post.postSubTitle && <div style={{ fontSize: '1.05rem', fontWeight: 500, marginBottom: 8 }}>{post.postSubTitle}</div>}
        {post.postCategory && <div style={{ fontSize: '0.95rem', color: '#64748b', marginBottom: 8 }}>Category: {post.postCategory}</div>}
        <div style={{ marginBottom: 16, whiteSpace: 'pre-line' }}>{post.postBody}</div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 24 }}>
          <button
            style={{ background: '#4f46e5', color: 'white', padding: '0.5rem 1rem', borderRadius: 6, border: 'none', fontWeight: 500, cursor: 'pointer' }}
            onClick={onEdit}
          >Edit</button>
          <button
            style={{ background: '#ef4444', color: 'white', padding: '0.5rem 1rem', borderRadius: 6, border: 'none', fontWeight: 500, cursor: 'pointer' }}
            onClick={onDelete}
          >Delete</button>
          <button
            style={{ background: '#e5e7eb', color: '#334155', padding: '0.5rem 1rem', borderRadius: 6, border: 'none', fontWeight: 500, cursor: 'pointer' }}
            onClick={onClose}
          >Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default PostDetailModal;
