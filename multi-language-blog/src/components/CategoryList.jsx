function CategoryList() {
  const categories = ["React", "SEO", "JavaScript"];

  return (
    <div className="flex gap-3">
      {categories.map((cat) => (
        <button
          key={cat}
          className="px-4 py-2 border rounded"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryList;