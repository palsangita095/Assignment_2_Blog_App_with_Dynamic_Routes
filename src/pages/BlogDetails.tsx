import React from 'react';
import { useParams } from 'react-router-dom';

const BlogDetails: React.FC = () => {
  const { authorId, blogId } = useParams();

  return (
    <div style={{ padding: '40px' }}>
      <h2>Blog Details</h2>
      <p><strong>Author ID:</strong> {authorId}</p>
      <p><strong>Blog ID:</strong> {blogId}</p>

      <p>
        This is the detailed content of blog <b>{blogId}</b> written by author <b>{authorId}</b>.
      </p>
    </div>
  );
};

export default BlogDetails;
