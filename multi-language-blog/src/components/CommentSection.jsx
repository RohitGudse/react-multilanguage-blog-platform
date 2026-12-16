
import { useState } from "react";

const CommentSection = () => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  const handleAddComment = () => {
    if (!comment.trim()) return;

    setComments((previousComments) => [
      ...previousComments,
      {
        id: Date.now(),
        text: comment.trim(),
      },
    ]);

    setComment("");
  };

  return (
    <section className="mt-10 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Comments
        </h2>

        <span className="text-gray-500">
          {comments.length} Comments
        </span>
      </div>

      <div className="space-y-3">
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts..."
          className="w-full rounded-lg border p-3 outline-none focus:ring-2 focus:ring-blue-500"
          rows="4"
        />

        <button
          onClick={handleAddComment}
          disabled={!comment.trim()}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Post Comment
        </button>
      </div>

      <div className="space-y-3">
        {comments.map((item) => (
          <div
            key={item.id}
            className="rounded-lg bg-gray-100 p-4"
          >
            <p className="text-gray-700">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CommentSection;
