import { Link } from "react-router-dom";

function ArticleBlog({ article }) {
  return (
    <Link to={`/blog/${article.id}`} className="inline-block cursor-pointer">
      <div className="flex items-center gap-4 md:gap-5">
        <img
          className="size-[88px] min-w-[88px] min-h-[88px] object-cover"
          src={article.img_url}
          alt={article.title}
        />
        <div>
          <h6>{article.title}</h6>
          <p>By {article.author_name}</p>
        </div>
      </div>
    </Link>
  );
}

export default ArticleBlog;
