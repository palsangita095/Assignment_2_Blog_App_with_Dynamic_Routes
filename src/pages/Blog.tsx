import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogData } from '../typescript/global.interface';

const Blog: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blog = blogData.find(b => b.id === Number(id));

  if (!blog) return (
    <div style={{ textAlign: 'center', padding: '100px' }}>
      <h2>Post Not Found</h2>
      <Link to="/" className="read-more-btn" style={{ textDecoration: 'none' }}>Return Home</Link>
    </div>
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <Link to="/" style={{ color: 'var(--primary-purple)', textDecoration: 'none', fontWeight: 'bold' }}>← BACK TO BLOGS</Link>
        <h1 style={{ fontSize: '3rem', margin: '20px 0 10px 0', color: 'var(--text-dark)' }}>{blog.title}</h1>
        <div style={{ color: 'var(--text-gray)' }}>
          By <Link to={`/author/${blog.authorId}`} style={{ color: 'var(--primary-purple)', fontWeight: 'bold' }}>{blog.authorName}</Link>
        </div>
      </header>

      <div style={{ 
        background: 'white', 
        padding: '40px', 
        borderRadius: '12px', 
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
        lineHeight: '1.8',
        fontSize: '1.1rem'
      }}>
        {blog.content}
      </div>
    </div>
  );
};

export default Blog;