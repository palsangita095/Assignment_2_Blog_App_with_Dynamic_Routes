import React from 'react';
import { Link } from 'react-router-dom';

interface Author {
  id: number;
  name: string;
}

const AllAuthor: React.FC = () => {
  
  const authors: Author[] = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Alex Johnson' },
  ];

  return (
    <div style={{ padding: '40px' }}>
      <h2>All Authors</h2>

      <ul style={{ marginTop: '20px' }}>
        {authors.map((author) => (
          <li key={author.id} style={{ marginBottom: '10px' }}>
            <Link
              to={`/author/${author.id}`}
              style={{
                textDecoration: 'none',
                color: '#0d6efd',
                fontWeight: 500,
              }}
            >
              {author.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AllAuthor;
