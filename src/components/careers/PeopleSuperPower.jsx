import { Skeleton } from "@/components/ui/skeleton"; // Import the Skeleton component
import { GetApiProvider } from "@/context/ApiProvider";
import { useContext } from "react";

function PeopleSuperPower() {
  // get employees data
  const { getEmployeesData, isEmployeesDataLoading } =
    useContext(GetApiProvider);

  return (
    <section className="padding">
      <div className="container">
        <h1 className="text-3xl md:text-4xl lg:text-[56px] lg:leading-[64px] font-bold text-center">
          People are our superpower.
        </h1>
        <div className="mt-6 md:mt-8 lg:mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-6">
          {/* Check if data is loading */}
          {isEmployeesDataLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col justify-center items-center text-center md:justify-normal md:items-start md:text-left gap-5"
                >
                  {/* Skeleton for image */}
                  <Skeleton className="w-full h-[450px] md:h-[300px] mb-5 md:mb-7" />

                  {/* Skeleton for name */}
                  <Skeleton className="h-6 w-48" />

                  {/* Skeleton for designation */}
                  <Skeleton className="h-4 w-32" />

                  {/* Skeleton for bio */}
                  <Skeleton className="h-4 w-full md:w-64" />
                </div>
              ))
            : getEmployeesData?.map((peopleSuperPower) => (
                <div
                  key={peopleSuperPower?.id}
                  className="flex flex-col justify-center items-center text-center md:justify-normal md:items-start md:text-left gap-5"
                >
                  <img
                    className="w-full h-[450px] md:h-[300px] object-fill md:object-cover mb-5 md:mb-7"
                    src={peopleSuperPower?.img_url}
                    alt={peopleSuperPower?.employee_name}
                  />
                  <h2 className="text-2xl md:text-3xl font-semibold">
                    {peopleSuperPower?.employee_name}
                  </h2>
                  <h3 className="text-lg font-semibold">
                    {peopleSuperPower?.designation}
                  </h3>
                  <p className="mx-8 md:mx-0">{peopleSuperPower?.bio}</p>
                </div>
              ))}
        </div>
      </div>
    </section>
  );
}

export default PeopleSuperPower;
