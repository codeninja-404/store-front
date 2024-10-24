import blogBg from "@/assets/blog-bg.png";
import ArticleBlog from "@/components/blog/ArticleBlog";
import BlogCard from "@/components/blog/BlogCard";
import TopArticles from "@/components/blog/TopArticles";
import { Skeleton } from "@/components/ui/skeleton"; // Assuming you have a Skeleton component
import { useGetBlogsQuery } from "@/services/api/pages/blogsSlice";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import PagesBanner from "@/shared/PagesBanner";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

function Blog() {
  // get blogs data
  const { data: getBlogsData, isLoading } = useGetBlogsQuery();
  const firstTwoBlogsData = getBlogsData?.data?.slice(0, 2);
  const topTenArticlesData = getBlogsData?.data?.slice(0, 10);

  return (
    <>
      <Helmet>
        <title>Storage Room - Blog</title>
      </Helmet>
      <Navbar />
      <PagesBanner pagesBg={blogBg} pagesLink="Blog" />
      <section className="my-8 md:my-12 lg:my-16">
        {isLoading ? (
          <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {/* Skeleton for the first two blogs */}
            {Array.from({ length: 2 }).map((_, index) => (
              <div key={index} className="relative overflow-hidden">
                <Skeleton className="w-full h-[600px]" />
                <div className="p-4 md:p-5 text-white absolute bottom-0 left-0 w-full h-full bg-gradient-to-b from-white/0 to-slate-900 flex justify-end items-start flex-col gap-3">
                  <Skeleton className="w-32 h-4" />
                  <Skeleton className="w-64 h-6" />
                  <Skeleton className="w-48 h-4 mt-7" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-[1500px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            {firstTwoBlogsData?.map((blog) => {
              const { id, title, img_url, author_name, created_at } = blog;
              return (
                <Link key={id} to={`/blog/${blog.id}`}>
                  <div className="relative overflow-hidden">
                    <img
                      className="w-full h-[600px] object-cover"
                      src={img_url}
                      alt={author_name}
                    />
                    <div className="p-4 md:p-5 text-white absolute bottom-0 left-0 w-full h-full bg-gradient-to-b from-white/0 to-slate-900 flex justify-end items-start flex-col gap-3">
                      <span className="font-medium">Featured Article</span>
                      <h1 className="font-semibold text-2xl md:text-3xl lg:text-4xl">
                        {title}
                      </h1>
                      <span className="mt-7">
                        By {author_name} : {new Date(created_at).toDateString()}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* top 10 articles */}
      <TopArticles blogsData={topTenArticlesData} isLoading={isLoading} />

      <section className="padding">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
          {/* blogs */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-x-4 lg:gap-x-5 gap-y-8 h-fit">
            {isLoading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <Skeleton key={index} className="w-full h-[300px]" />
                ))
              : getBlogsData?.data?.slice(0, 4)?.map((blog) => {
                  return <BlogCard key={blog.id} blog={blog} />;
                })}
          </div>

          {/* recent article */}
          <div className="bg-[#F2F9FF] p-5 md:p-6 h-fit">
            <h3 className="font-medium text-xl mb-4 md:mb-6 lg:mb-10">
              Recent Articles
            </h3>
            <div className="space-y-5 lg:space-y-6">
              {isLoading
                ? Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="w-full h-12" />
                  ))
                : getBlogsData?.data?.map((article, ind) => {
                    return <ArticleBlog key={ind + 1} article={article} />;
                  })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Blog;
