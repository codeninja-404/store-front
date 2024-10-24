import ArticleBlog from "@/components/blog/ArticleBlog";
import BlogCard from "@/components/blog/BlogCard";
import { Skeleton } from "@/components/ui/skeleton"; // Import your Skeleton component
import {
  useGetBlogDetailsQuery,
  useGetBlogsQuery,
} from "@/services/api/pages/blogsSlice";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";

function BlogDetails() {
  const { id } = useParams();
  const dynamicId = parseInt(id);

  // get blogs data
  const { data: getBlogsData, isLoading: isBlogsLoading } = useGetBlogsQuery();

  // get blog details data
  const { data: blogDetailsData, isLoading } =
    useGetBlogDetailsQuery(dynamicId);
  const singleBlogData = blogDetailsData?.data;

  return (
    <>
      <Helmet>
        <title>Blog Details</title>
      </Helmet>
      <Navbar />

      <section className="padding">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
          {/* Blog details */}
          <div className="lg:col-span-2 h-fit">
            {isLoading ? (
              <>
                {/* Blog Image Skeleton */}
                <Skeleton className="w-full h-[350px] md:h-[450px] lg:h-[500px] mb-8 md:mb-10 lg:mb-12 rounded-lg" />
                {/* Title Skeleton */}
                <Skeleton className="h-8 w-3/4 mb-6 md:mb-8 lg:mb-10 rounded-lg" />
                {/* Date Skeleton */}
                <Skeleton className="h-6 w-1/4 mb-6 md:mb-8 lg:mb-10 rounded-lg" />
                {/* Description Skeleton */}
                <Skeleton className="h-4 w-full mb-4 rounded-lg" />
                <Skeleton className="h-4 w-full mb-4 rounded-lg" />
                <Skeleton className="h-4 w-3/4 mb-4 rounded-lg" />
                {/* Author Skeleton */}
                <Skeleton className="h-4 w-1/4 rounded-lg" />
              </>
            ) : (
              singleBlogData && (
                <>
                  <img
                    className="w-full h-[350px] md:h-[450px] lg:h-[500px] object-cover mb-8 md:mb-10 lg:mb-12"
                    src={singleBlogData?.img_url}
                    alt={singleBlogData?.author_name}
                  />
                  <div>
                    <h1 className="font-bold text-2xl md:text-3xl">
                      {singleBlogData?.title}
                    </h1>
                    <h5 className="font-medium my-6 md:my-8 lg:my-10">
                      Updated:{" "}
                      {new Date(singleBlogData?.created_at).toDateString()}
                    </h5>
                    <div className="space-y-4 lg:space-y-6">
                      <div
                        dangerouslySetInnerHTML={{
                          __html: singleBlogData?.description,
                        }}
                      ></div>
                      <p>By {singleBlogData?.author_name}</p>
                    </div>
                  </div>
                </>
              )
            )}
          </div>

          {/* Recent Articles */}
          <div className="bg-[#F2F9FF] p-5 md:p-6 h-fit">
            <h3 className="font-medium text-xl mb-4 md:mb-6 lg:mb-10">
              Recent Articles
            </h3>
            <div className="space-y-5 lg:space-y-6">
              {isBlogsLoading
                ? Array.from({ length: 3 }).map((_, index) => (
                    <div key={index} className="space-y-3">
                      <Skeleton className="h-6 w-3/4 rounded-lg" />
                      <Skeleton className="h-4 w-1/2 rounded-lg" />
                    </div>
                  ))
                : getBlogsData?.data?.map((article) => (
                    <ArticleBlog key={article.id} article={article} />
                  ))}
            </div>
          </div>
        </div>

        {/* Related Articles */}
        <div className="container pt-[60px] md:pt-[80px] lg:pt-[120px]">
          <h1 className="text-3xl md:text-4xl lg:text-[56px] lg:leading-[64px] font-bold md:max-w-2xl mr-auto">
            Related Articles
          </h1>
          <div className="mt-6 md:mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4 md:gap-x-5 gap-y-8">
            {isBlogsLoading
              ? Array.from({ length: 3 }).map((_, index) => (
                  <div key={index} className="space-y-3">
                    <Skeleton className="h-[250px] w-full rounded-lg" />
                    <Skeleton className="h-6 w-3/4 rounded-lg" />
                    <Skeleton className="h-4 w-1/2 rounded-lg" />
                  </div>
                ))
              : getBlogsData?.data?.map((blog, ind) => (
                  <BlogCard key={ind + 1} blog={blog} />
                ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default BlogDetails;
