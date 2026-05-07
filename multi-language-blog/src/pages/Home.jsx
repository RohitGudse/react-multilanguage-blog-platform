import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />

      <div className="grid md:grid-cols-3 gap-4 p-6">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default Home;