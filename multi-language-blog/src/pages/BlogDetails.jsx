import { useParams } from "react-router-dom";
import blogs from "../data/blogs";
import ReactMarkdown from "react-markdown";

function BlogDetails() {
  const { id } = useParams();

  const blog = blogs.find((b) => b.id == id);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-4">
        {blog.title}
      </h1>

      <ReactMarkdown>
        {blog.content}
      </ReactMarkdown>
    </div>
  );
}

export default BlogDetails;