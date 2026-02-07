import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogData } from '../../typescript/global.interface';

const Details: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const blog = blogData.find(b => b.id === Number(id));

  if (!blog) return <div><h2>Post Not Found</h2><Link to="/">Go Home</Link></div>;

  return (
    <div className="blog-content">
      <h1>{blog.title}</h1>
      <small>Author: <Link to={`/author/${blog.authorId}`}>{blog.authorName}</Link></small>
      <p style={{ marginTop: '20px', lineHeight: '1.6' }}>{blog.content}</p>
      <Link to="/">← Back to Dashboard</Link>
    </div>
  );
};

export default Details;