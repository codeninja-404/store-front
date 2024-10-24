import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton"; // Assuming you have the Skeleton component from ShadCN
import { ChevronsRight } from "lucide-react";

function CommonChooseUs({
  title,
  description,
  data,
  rootCls,
  childCls,
  children,
  isLoading, // Pass loading state
}) {
  return (
    <section>
      <div className="container">
        {/* top */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-4 items-center ${rootCls}`}
        >
          <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
            {title}
          </h1>
          <div className={childCls}>
            <p>{description}</p>
            {children}
          </div>
        </div>

        {/* bottom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-4 md:gap-5">
          {/* content */}
          {isLoading
            ? // Show skeleton loaders while loading
              Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center md:text-left md:items-start rounded-md shadow-custom p-6 lg:p-8"
                >
                  <Skeleton className="size-[76px] rounded-full" />
                  <Skeleton className="h-6 w-32 mt-5 mb-3" />
                  <Skeleton className="h-4 w-full lg:w-3/4" />
                  <Skeleton className="h-6 w-24 mt-7 lg:mt-9" />
                </div>
              ))
            : // Show data when not loading
              data?.map((chooseUs) => {
                return (
                  <div
                    key={chooseUs.id}
                    className="flex flex-col items-center text-center md:text-left md:items-start rounded-md shadow-custom p-6 lg:p-8 cursor-pointer"
                  >
                    <img
                      className="size-[76px] rounded-full object-cover"
                      src={chooseUs.img_url}
                      alt={chooseUs.title}
                    />

                    <h3 className="font-semibold text-xl lg:text-[22px] mt-5 mb-3">
                      {chooseUs.title}
                    </h3>
                    <p className="text-sm mx-4 md:mx-0 lg:mr-10">
                      {chooseUs.description.slice(0, 100)}...
                    </p>

                    <div className="mt-7 lg:mt-9 text-primary flex items-center gap-2 font-semibold">
                      <ChevronsRight />
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline">Read more</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md">
                          <div
                            key={chooseUs.id}
                            className="flex flex-col items-center text-center md:text-left md:items-start rounded-md p-6 lg:p-8 cursor-pointer"
                          >
                            <img
                              className="w-full max-h-[180px] rounded-md object-fill"
                              src={chooseUs.img_url}
                              alt={chooseUs.title}
                            />

                            <h3 className="font-semibold text-xl lg:text-[22px] mt-5 mb-3">
                              {chooseUs.title}
                            </h3>
                            <p className="text-sm mx-4">
                              {chooseUs.description}
                            </p>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}

export default CommonChooseUs;
