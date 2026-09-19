import React from "react";

const BlogStats = ({ totalPosts = 0, totalViews = 0 }) => {
  const stats = [
    { label: "Total Posts", value: totalPosts },
    { label: "Total Views", value: totalViews },
  ];

  return (
    <section>
      <h3>Blog Statistics</h3>

      {stats.map(({ label, value }) => (
        <p key={label}>
          {label}: {value}
        </p>
      ))}
    </section>
  );
};

export default BlogStats;