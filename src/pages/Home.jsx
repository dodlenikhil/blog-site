import React from "react";
import NavbarComp from "../components/NavbarComp";
import "./Home.css";
import Trending from "../components/Trending";
import blogs from "../utils/MockData";

const Home = () => {
  return (
    <div className="home-container">
      <NavbarComp />
      <div className="home-content">
        <h1>Welcome to the Blogging Website</h1>
        <p>Explore categories, read blogs, and share your thoughts!</p>

        <h2 className="mt-5 mb-4 text-black">Trending Blogs</h2>

        <div className="row">
          {blogs.map((blog) => (
            <Trending blog={blog} key={blog.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
