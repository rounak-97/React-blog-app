import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchPosts } from "../api/postsApi";
import BlogList from "../components/BlogList";
import { FiArrowUp, FiArrowDown } from "react-icons/fi";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get("sort");

  useEffect(() => {
    async function loadPosts() {
      try {
        const data = await fetchPosts();
        setPosts(data);
      } catch {
        setError("Unable to load blog posts.");
      } finally {
        setLoading(false);
      }
    }
    loadPosts();
  }, []);

  if (loading) return <p className="status-text">Loading blogs...</p>;
  if (error) return <p className="status-text error">{error}</p>;

  return (
    <div className="home-container">
      <header className="home-header">
        <h1 className="page-title">Blog Explorer</h1>
        <p className="page-subtitle">
          Discover articles written by different authors
        </p>

        <div className="sort-container">
          <span className="sort-label">Sort by title:</span>

          <button
            className={`btn btn-secondary sort-btn ${
              sort === "asc" ? "active" : ""
            }`}
            onClick={() => setSearchParams({ sort: "asc" })}
          >
            <FiArrowUp size={14} style={{ marginRight: 6 }} />
            A → Z
          </button>

          <button
            className={`btn btn-secondary sort-btn ${
              sort === "desc" ? "active" : ""
            }`}
            onClick={() => setSearchParams({ sort: "desc" })}
          >
            <FiArrowDown size={14} style={{ marginRight: 6 }} />
            Z → A
          </button>
        </div>
      </header>

      <BlogList posts={posts} sortOrder={sort} />
    </div>
  );
}

export default Home;
