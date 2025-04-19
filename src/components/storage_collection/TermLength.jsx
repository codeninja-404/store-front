import { Skeleton } from "@/components/ui/skeleton"; // Assuming a Skeleton component is available
import { GetApiProvider } from "@/context/ApiProvider";
import { useContext, useState } from "react";

function TermLength({ onComplete, initialData }) {
  const [selectedTerm, setSelectedTerm] = useState(
    initialData?.termLength || null
  );

  // handle selection
  const handleTermSelection = (termLength) => {
    setSelectedTerm(termLength);
    onComplete({ termLength });
  };

  // get storages length data
  const { getStoragesLengthData, isStoragesLengthDataLoading } =
    useContext(GetApiProvider);

  return (
    <section>
      <div className="">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] mb-4 md:mb-5">
          Select term length
        </h1>
        <p>The longer you store, the more you save.</p>

        {/* Loading Skeleton */}
        {isStoragesLengthDataLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mt-8 md:mt-10 lg:mt-14">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="p-[70px] rounded-md bg-white shadow-custom relative"
              >
                <Skeleton className="w-16 h-16 mb-4" /> {/* Icon Skeleton */}
                <Skeleton className="w-24 h-6 mb-4" /> {/* Title Skeleton */}
                <Skeleton className="w-32 h-4" /> {/* Description Skeleton */}
              </div>
            ))}
          </div>
        ) : (
          // Term length options
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mt-8 md:mt-10 lg:mt-14">
            {getStoragesLengthData?.map((termLength, idx) => (
              <div
                key={termLength.id}
                className={`flex flex-col justify-center text-center items-center gap-4 p-[70px] rounded-md bg-white shadow-custom relative my-transition group hover:text-white hover:bg-primary ${
                  selectedTerm?.id === termLength?.id
                    ? "!bg-primary !text-white"
                    : ""
                }`}
                onClick={() => handleTermSelection(termLength)}
                style={{ cursor: "pointer" }}
              >
                <span className="text-primary font-inter text-sm p-2 bg-[#EEF8FF] rounded-md absolute top-3 right-3 my-transition">
                  {termLength?.discount} % Discount
                </span>
                <div className="relative">
                  <img
                    className="size-[96px] my-transition group-hover:mix-blend-screen"
                    src={termLength?.img_url}
                    alt=""
                  />

                  <span
                    className={`absolute  top-[60%] -translate-y-1/2 left-1/2 -translate-x-1/2 text-xl md:text-2xl lg:text-3xl font-semibold font-inter text-primary my-transition group-hover:text-white ${
                      selectedTerm?.id === termLength?.id ? "!text-white" : ""
                    }`}
                  >
                    {termLength?.no_of_month}
                  </span>
                </div>
                <div>
                  <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-6 md:mb-8">
                    {termLength?.title}
                  </h2>
                  {idx === 0 && (
                    <h5
                      className={`text-lg font-medium text-muted-foreground my-transition group-hover:text-white ${
                        selectedTerm?.id === termLength.id ? "!text-white" : ""
                      }`}
                    >
                      {termLength?.short_title}
                    </h5>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default TermLength;
