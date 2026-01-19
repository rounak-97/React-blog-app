import BlogCard from "./BlogCard";

function BlogList({ posts, sortOrder }) {
  let sortedPosts = [...posts];

  if (sortOrder === "asc") {
    sortedPosts.sort((a, b) =>
      a.title.localeCompare(b.title, "en", { sensitivity: "base" })
    );
  }

  if (sortOrder === "desc") {
    sortedPosts.sort((a, b) =>
      b.title.localeCompare(a.title, "en", { sensitivity: "base" })
    );
  }

  return (
    <section className="blog-grid">
      {sortedPosts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </section>
  );
}

export default BlogList;
