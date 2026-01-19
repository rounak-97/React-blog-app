import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPostById } from "../api/postsApi";
import { FiArrowLeft, FiUser } from "react-icons/fi";

function BlogDetails() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadPost() {
      try {
        const data = await fetchPostById(id);
        setPost(data);
      } catch {
        setError("Unable to load blog details.");
      } finally {
        setLoading(false);
      }
    }
    loadPost();
  }, [id]);

  if (loading) return <p className="status-text">Loading blog...</p>;
  if (error) return <p className="status-text error">{error}</p>;
  if (!post) return null;

  return (
    <div className="blog-details-container">
      <article className="card blog-details-card">
        <header className="blog-details-header">
          <h1 className="blog-details-title">{post.title}</h1>

          <span className="blog-details-author">
            <FiUser size={14} /> Author #{post.userId}
          </span>
        </header>

        <div className="blog-details-content">
          <p>{post.body}</p>
        </div>

        <footer className="blog-details-actions">
          <Link to="/" className="btn btn-secondary">
            <FiArrowLeft size={16} style={{ marginRight: 6 }} />
            Back to Home
          </Link>

          <Link
            to={`/author/${post.userId}`}
            className="btn btn-primary"
          >
            <FiUser size={16} style={{ marginRight: 6 }} />
            View Author
          </Link>
        </footer>
      </article>
    </div>
  );
}

export default BlogDetails;
