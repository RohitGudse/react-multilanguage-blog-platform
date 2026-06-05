import React from "react";

const FeaturedPost = ({ post }) => {
  return (
    <div className="featured-post">
      <img src={post.image} alt={post.title} />
      <h2>{post.title}</h2>
      <p>{post.description}</p>
    </div>
  );
};

export default FeaturedPost;