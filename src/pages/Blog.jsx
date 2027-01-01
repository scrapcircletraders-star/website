import { blogPosts } from '../config.js';

export default function Blog() {
  return (
    <div className="container page">
      <h1>Blog</h1>
      <div className="blog-grid">
        {blogPosts.map((p) => (
          <article className="blog-card" key={p.slug}>
            <div className="blog-img">♻️</div>
            <div className="blog-body">
              <small className="muted">{new Date(p.date).toDateString()}</small>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
