import React from "react";

const BlogStats = ({ totalPosts, totalViews }) => {
  return (
    <div>
      <h3>Blog Statistics</h3>
      <p>Total Posts: {totalPosts}</p>
      <p>Total Views: {totalViews}</p>
    </div>
  );
};

export default BlogStats;