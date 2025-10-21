// src/components/Trending.jsx
import "./Trending.css";

function Trending({ blog }) {
  let image = "";
  switch (blog.category) {
    case "Programming":
      image = "programming-blog-cover.jpg";
      break;
    case "Cooking":
      image = "cooking-home.jpg";
      break;
    case "Travelling":
      image = "travelling-blog-cover.jpg";
      break;
    case "Workouts":
      image = "Workouts-blog-cover.jpg";
      break;
    case "Health":
      image = "Health-blogs-cover.jpg";
      break;
    default:
      image = "default-blog-cover.jpg";
  }

  return (
    <div className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4 d-flex align-items-stretch">
      <div className="card trending-card w-100">
        <img
          src={`/media/${image}`}
          className="card-img-top"
          alt={blog.category}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{blog.title}</h5>
          <p className="category-text">{blog.category}</p>
          <p className="card-text flex-grow-1">{blog.previewDescription}</p>
          <a href="#" className="btn btn-primary mt-auto">
            Read More
          </a>
        </div>
      </div>
    </div>
  );
}

export default Trending;
