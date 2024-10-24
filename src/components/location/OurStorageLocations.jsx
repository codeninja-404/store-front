import { Skeleton } from "@/components/ui/skeleton"; // Assuming you have a reusable Skeleton component
import { useGetLocationsQuery } from "@/services/api/pages/locationSlice";

function OurStorageLocations() {
  // get locations data
  const { data: getLocationsData, isLoading } = useGetLocationsQuery();

  return (
    <section className="py-[40px] md:py-[60px] lg:py-[80px]">
      <h1 className="container text-3xl md:text-4xl lg:text-[60px] font-bold text-center mb-[60px] md:mb-[80px] lg:mb-[100px]">
        Our Storage Locations
      </h1>

      {isLoading ? (
        <div className="container flex flex-wrap justify-center gap-8 text-center gap-y-8 -mt-8">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="md:w-[200px]">
              <Skeleton className="h-8 w-[150px] mx-auto" />
            </div>
          ))}
        </div>
      ) : (
        // Display the actual data when available
        <div className="container flex flex-wrap justify-center gap-8 text-center gap-y-8 -mt-8">
          {getLocationsData?.data?.map((storageLocation) => {
            const { id, area } = storageLocation;
            return (
              <div key={id} className="md:w-[200px]">
                <p className="inline-block px-4 text-base md:text-lg lg:text-xl font-semibold text-[#414149] border-b border-[#414149] mx-auto my-transition hover:cursor-pointer hover:text-primary hover:pl-6">
                  {area}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default OurStorageLocations;
