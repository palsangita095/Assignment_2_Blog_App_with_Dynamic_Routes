import React from 'react';
import { Link, useParams } from 'react-router-dom';

const Author: React.FC = () => {
  const { authorId } = useParams();

  const blogs = [
    { id: 1, title: 'React Basics', authorId: '1' },
    { id: 2, title: 'Advanced React', authorId: '1' },
    { id: 3, title: 'TypeScript Guide', authorId: '2' },
  ];

  const authorBlogs = blogs.filter(
    blog => blog.authorId === authorId
  );

  return (
    <div style={{ padding: '40px' }}>
      <h2>Blogs by Author {authorId}</h2>

      <ul>
        {authorBlogs.map(blog => (
          <li key={blog.id}>
            <Link to={`/author/${authorId}/blog/${blog.id}`}>
              {blog.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Author;
