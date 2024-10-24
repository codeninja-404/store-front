import storageLengthImg from "@/assets/storage-size.png";
import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton from ShadCN
import { GetApiProvider } from "@/context/ApiProvider";
import { useContext, useState } from "react";

function StorageSize({ onComplete, initialData }) {
  const [selectedSize, setSelectedSize] = useState(initialData.size || null);

  // handle selection
  const handleSelection = (size) => {
    setSelectedSize(size);
    onComplete({ size });
  };

  // get storages size data
  const { getStoragesSizeData, isStoragesSizeDataLoading } =
    useContext(GetApiProvider);

  return (
    <section>
      <div>
        <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] mb-4 md:mb-5">
          Select storage size
        </h1>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 md:gap-8 items-center justify-center mt-8 md:mt-10 lg:mt-14">
          <div className="xl:col-span-7 lg:text-left lg:mr-12">
            {/* Storage size options */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-3 gap-4 md:gap-5">
              {isStoragesSizeDataLoading
                ? // Show skeleton while loading
                  Array(6)
                    .fill(0)
                    .map((_, index) => (
                      <div
                        key={index}
                        className="flex flex-col justify-center text-center items-center gap-4 p-6 rounded-md bg-white shadow-custom relative"
                      >
                        <Skeleton className="h-8 w-20 mb-4" />
                        <Skeleton className="h-6 w-28 mb-2" />
                        <Skeleton className="h-6 w-24" />
                      </div>
                    ))
                : // Render the storage size options if available
                  getStoragesSizeData?.map((storageLength) => (
                    <div
                      key={storageLength.id}
                      className={`flex flex-col justify-center text-center items-center gap-4 p-6 rounded-md bg-white shadow-custom relative my-transition group hover:text-white hover:bg-primary cursor-pointer ${
                        selectedSize?.id === storageLength.id
                          ? "!bg-primary !text-white"
                          : ""
                      }`}
                      onClick={() => handleSelection(storageLength)}
                    >
                      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                        {storageLength.width}’ x {storageLength.height}’
                      </h2>
                      <div className="space-y-3 md:space-y-4 lg:space-y-5">
                        <p
                          className={`text-sm my-transition group-hover:text-white ${
                            selectedSize?.id === storageLength.id
                              ? "!bg-primary !text-white"
                              : ""
                          }`}
                        >
                          {storageLength.title}
                        </p>
                        <h3
                          className={`text-lg font-medium text-primary my-transition group-hover:text-white ${
                            selectedSize?.id === storageLength.id
                              ? "!bg-primary !text-white"
                              : ""
                          }`}
                        >
                          ${storageLength.price} / Month
                        </h3>
                      </div>
                    </div>
                  ))}
            </div>
          </div>

          {/* Image */}
          <img
            className="xl:col-span-5 hidden lg:inline-block lg:mx-auto"
            src={storageLengthImg}
            alt="Storage Size"
          />
        </div>
      </div>
    </section>
  );
}

export default StorageSize;
