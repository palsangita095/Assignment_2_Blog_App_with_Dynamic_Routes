import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogData } from '../../typescript/global.interface';

const Posts: React.FC = () => {
  const { authorId } = useParams<{ authorId: string }>();
  const authorPosts = blogData.filter(b => b.authorId === Number(authorId));
  
  const authorName = authorPosts.length > 0 ? authorPosts[0].authorName : "Unknown";

  return (
    <div>
      <h2>Posts by {authorName}</h2>
      <ul>
        {authorPosts.map(post => (
          <li key={post.id} style={{ marginBottom: '10px' }}>
            <Link to={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
      <Link to="/">Back to Dashboard</Link>
    </div>
  );
};

export default Posts;