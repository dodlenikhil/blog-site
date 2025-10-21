import React, { useState } from "react";
import NavbarComp from "../components/NavbarComp";
import blogs from "../utils/MockData";
import "./category.css";
import Tranding from "../components/Trending";
const Category = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter blogs based on category
  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter((blog) => blog.category === selectedCategory);

  const categories = ["All", "Cooking", "Workouts", "Travelling", "Programming"];

  return (
    <div className="category-container">
      <NavbarComp />
      <div className="category-content">
        <h1 className="text-center mb-4">Select by Category</h1>

        {/* Category buttons */}
        <div className="category-buttons mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn btn-outline-primary mx-2 ${
                selectedCategory === cat ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filtered blogs */}
        <div className="row">
          {filteredBlogs.map((blog) => (
            <div className="col-lg-4 col-md-6 col-sm-12 mb-4" key={blog.id}>
              <div className="card h-100">
                <img
                  src={blog.image}
                  className="card-img-top"
                  alt={blog.title}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{blog.title}</h5>
                  <p className="card-text">{blog.previewDescription}</p>
                  <p className="text-muted small">{blog.category}</p>
                  <a href="#" className="btn btn-primary">
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}

          {filteredBlogs.length === 0 && (
            <p className="text-center text-muted mt-5">No blogs found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Category;
