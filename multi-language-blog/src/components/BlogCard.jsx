import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="border p-4 rounded-lg shadow">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p>{blog.category}</p>

      <Link to={`/blog/${blog.id}`}>
        Read More
      </Link>
    </div>
  );
}

export default BlogCard;