import React from "react";

const FeaturedPosts = ({ posts }) => {
  return (
    <div className="featured-posts">
      <h2>Featured Posts</h2>
      {posts?.slice(0, 3).map((post) => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.description}</p>
        </div>
      ))}
    </div>
  );
};

export default FeaturedPosts;