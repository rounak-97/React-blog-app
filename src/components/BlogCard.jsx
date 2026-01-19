import { Link } from "react-router-dom";
import { FiBookOpen, FiUser } from "react-icons/fi";

function BlogCard({ post }) {
  return (
    <article className="card blog-card">
      <div>
        <h3 className="blog-title">{post.title}</h3>

        <span className="author-badge">
          <FiUser size={14} /> Author #{post.userId}
        </span>
      </div>

      <div className="card-actions">
        <Link to={`/blog/${post.id}`} className="btn btn-primary">
          <FiBookOpen size={16} style={{ marginRight: 6 }} />
          Read Blog
        </Link>

        <Link to={`/author/${post.userId}`} className="btn btn-secondary">
          <FiUser size={16} style={{ marginRight: 6 }} />
          View Author
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;