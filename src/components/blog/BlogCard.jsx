import { Link } from "react-router-dom";
function BlogCard({ blog, cls }) {
  return (
    <Link to={`/blog/${blog.id}`}>
      <img
        src={blog.img_url}
        alt={blog.author_name}
        className={`w-full h-[380px] object-cover ${cls}`}
      />

      <div className="space-y-3 mt-4">
        <h1 className="font-semibold text-xl">{blog.title}</h1>
        <p>By {blog.author_name}</p>
      </div>
    </Link>
  );
}

export default BlogCard;
