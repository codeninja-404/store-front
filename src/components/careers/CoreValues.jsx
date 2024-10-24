import { Skeleton } from "@/components/ui/skeleton"; // Import the Skeleton component
import { useGetCoreValuesQuery } from "@/services/api/pages/employeesSlice";

function CoreValues() {
  // get core values data
  const { data: getCoreValuesData, isLoading: isCoreValuesDataLoading } =
    useGetCoreValuesQuery();

  return (
    <section className="padding">
      <div className="container">
        <h1 className="text-3xl md:text-4xl lg:text-[56px] lg:leading-[64px] font-bold text-center">
          Core Values
        </h1>
        <div className="mt-6 md:mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-6">
          {isCoreValuesDataLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col justify-center items-center text-center md:justify-normal md:items-start md:text-left gap-5 shadow-custom p-4 md:p-5 rounded-md"
                >
                  {/* Skeleton for icon/image */}
                  <Skeleton className="size-[40px]" />

                  {/* Skeleton for title */}
                  <Skeleton className="h-6 w-48" />

                  {/* Skeleton for description */}
                  <Skeleton className="h-4 w-full md:w-64" />
                </div>
              ))
            : getCoreValuesData?.map((intelligentSoftware) => (
                <div
                  key={intelligentSoftware?.id}
                  className="flex flex-col justify-center items-center text-center md:justify-normal md:items-start md:text-left gap-5 shadow-custom p-4 md:p-5 rounded-md"
                >
                  <img
                    className="size-[40px] object-fill"
                    src={intelligentSoftware?.img_url}
                    alt={intelligentSoftware?.title}
                  />
                  <h3 className="text-xl font-semibold">
                    {intelligentSoftware?.title}
                  </h3>
                  <p className="mx-8 md:mx-0">
                    {intelligentSoftware?.description}
                  </p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

export default CoreValues;
