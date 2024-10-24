import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton
import { useGetHelpCenterQuery } from "@/services/api/pages/helpCenterSlice";

function FeaturedArticles() {
  // help center data get
  const { data: getHelpCenterData, isLoading } = useGetHelpCenterQuery();

  return (
    <section className="bg-[#F2F9FF] padding">
      <div className="container">
        <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-6 md:mb-8 lg:mb-10">
          Featured Articles
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {isLoading
            ? // Render Skeleton while loading
              Array(4)
                .fill(0)
                .map((_, index) => (
                  <div
                    key={index}
                    className="p-4 md:p-5 rounded-md bg-white space-y-3 text-center md:text-left"
                  >
                    <Skeleton className="h-8 w-3/4 mb-3" />{" "}
                    {/* Skeleton for title */}
                    <Skeleton className="h-4 w-full mb-2" />{" "}
                    {/* Skeleton for question */}
                    <Skeleton className="h-4 w-2/3" />{" "}
                    {/* Skeleton for answer */}
                  </div>
                ))
            : // Render actual data when not loading
              getHelpCenterData?.map((featuredArticle) => {
                return (
                  <div
                    key={featuredArticle.id}
                    className="p-4 md:p-5 rounded-md bg-white space-y-3 text-center md:text-left"
                  >
                    <h3 className="font-semibold md:text-2xl">
                      {featuredArticle?.title}
                    </h3>
                    <div className="space-y-3 md:space-y-5">
                      <p>{featuredArticle?.qa_pairs[0]?.q}</p>
                      {/* Uncomment this line if you want to show the answer */}
                      {/* <p>{featuredArticle?.qa_pairs[0]?.a}</p> */}
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}

export default FeaturedArticles;
