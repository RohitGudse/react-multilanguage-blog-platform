function CommentSection() {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold">
        Comments
      </h2>

      <textarea
        placeholder="Write comment..."
        className="border p-3 w-full mt-4"
      />
    </div>
  );
}

export default CommentSection;