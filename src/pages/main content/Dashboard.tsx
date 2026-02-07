import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { blogData } from '../../typescript/global.interface';

const Dashboard: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sortOrder = searchParams.get('sort') || 'asc';

  const sortedBlogs = [...blogData].sort((a, b) => 
    sortOrder === 'asc' ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title)
  );

  return (
    <div>
      <div className="hero-banner">
        <h1>A BEAUTIFUL BLOG WITH NO IMAGES REQUIRED</h1>
        <div style={{ marginTop: '20px' }}>
          <button onClick={() => setSearchParams({ sort: 'asc' })} style={{ margin: '0 5px' }}>Sort A-Z</button>
          <button onClick={() => setSearchParams({ sort: 'desc' })} style={{ margin: '0 5px' }}>Sort Z-A</button>
        </div>
      </div>

      <h2 className="section-title">Blogs</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-gray)', marginBottom: '40px' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.
      </p>

      <div className="blog-grid">
        {sortedBlogs.map(blog => (
          <article key={blog.id} className="card">
            <div>
              <h3>{blog.title}</h3>
              <p>{blog.content.substring(0, 120)}...</p>
              <div style={{ marginBottom: '15px' }}>
                <Link to={`/author/${blog.authorId}`} style={{ fontSize: '0.8rem', color: 'var(--primary-purple)', textDecoration: 'none', fontWeight: 'bold' }}>
                  By {blog.authorName}
                </Link>
              </div>
            </div>
            <Link to={`/blog/${blog.id}`}>
              <button className="read-more-btn">View Details</button>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;