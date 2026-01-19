import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchPosts } from "../api/postsApi";
import BlogList from "../components/BlogList";
import { FiArrowLeft, FiUser } from "react-icons/fi";

function Author() {
  const { authorId } = useParams();

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadAuthorPosts() {
      try {
        const allPosts = await fetchPosts();
        const authorPosts = allPosts.filter(
          (post) => post.userId === Number(authorId)
        );
        setPosts(authorPosts);
      } catch {
        setError("Unable to load author posts.");
      } finally {
        setLoading(false);
      }
    }
    loadAuthorPosts();
  }, [authorId]);

  if (loading) return <p className="status-text">Loading author posts...</p>;
  if (error) return <p className="status-text error">{error}</p>;

  return (
    <div className="author-page">
      <header className="author-header">
        <div>
          <h1 className="author-title">
            <FiUser size={18} /> Author #{authorId}
          </h1>
          <p className="author-subtitle">
            {posts.length} post{posts.length !== 1 ? "s" : ""}
          </p>
        </div>

        <Link to="/" className="btn btn-secondary">
          <FiArrowLeft size={16} style={{ marginRight: 6 }} />
          Back to Home
        </Link>
      </header>

      {posts.length === 0 ? (
        <p className="status-text">No posts found for this author.</p>
      ) : (
        <BlogList posts={posts} />
      )}
    </div>
  );
}

export default Author;
