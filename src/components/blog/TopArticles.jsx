import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Skeleton } from "../ui/skeleton";
import BlogCard from "./BlogCard";

function TopArticles({ blogsData, isLoading }) {
  return (
    <section className="bg-[#F2F9FF] padding">
      <div className="container">
        <h1 className="text-3xl md:text-4xl lg:text-[56px] lg:leading-[64px] font-bold md:max-w-2xl mr-auto pb-8 md:pb-6">
          TOP 10 ARTICLES OF ALL TIME
        </h1>

        {/* slider  */}
        <Carousel
          opts={{
            align: "center",
          }}
          className="w-full mt-8 md:mt-10 lg:mt-12 relative"
        >
          <CarouselContent>
            {isLoading
              ? Array.from({ length: 10 }).map((_, index) => (
                  <CarouselItem
                    key={index}
                    className="md:basis-1/2 lg:basis-1/4 relative"
                  >
                    <div className="flex flex-col space-y-3 p-2">
                      {/* Skeleton for Blog Image */}
                      <Skeleton className="h-[200px] w-full rounded-lg  animate-pulse" />
                      {/* Skeleton for Blog Title */}
                      <Skeleton className="h-6 w-[80%] rounded-md animate-pulse" />
                      {/* Skeleton for Blog Author */}
                      <Skeleton className="h-4 w-[50%] rounded-md animate-pulse" />
                    </div>
                  </CarouselItem>
                ))
              : blogsData?.map((blog, ind) => {
                  return (
                    <CarouselItem
                      key={blog.id}
                      className="md:basis-1/2 lg:basis-1/4 relative"
                    >
                      <BlogCard blog={blog} cls="!h-[255px]">
                        <span className="bg-primary text-white font-semibold text-3xl p-6 flex justify-center items-center size-8  absolute top-1 right-1">
                          {ind + 1}
                        </span>
                      </BlogCard>
                    </CarouselItem>
                  );
                })}
          </CarouselContent>
          <div className="absolute -top-8 right-12 z-[99999]">
            <CarouselPrevious />
            <CarouselNext />
          </div>
        </Carousel>
      </div>
    </section>
  );
}

export default TopArticles;
