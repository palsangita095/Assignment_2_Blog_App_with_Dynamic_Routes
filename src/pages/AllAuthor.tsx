import React from 'react';
import { Link } from 'react-router-dom';

const AllAuthor: React.FC = () => {
  const authors = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Alex Johnson' },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <h2>All Authors</h2>

      <ul>
        {authors.map(author => (
          <li key={author.id}>
            <Link to={`/author/${author.id}`}>
              {author.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllAuthor;
