import wareHouseImg from "@/assets/warehouse-storage.png";
import { GetApiProvider } from "@/context/ApiProvider";
import { ArrowRight } from "lucide-react";
import { useContext } from "react";
import { Button } from "../ui/button";

function WareHouseFee({ onComplete, stepData }) {
  // get storages warehouse data
  const { getStoragesWarehouseData } = useContext(GetApiProvider);

  // handle selection
  const handleTermSelection = (price) => {
    onComplete({ price });
  };
  return (
    <section>
      <div className="max-w-[726px]">
        <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] lg:leading-[68px] mb-4 md:mb-5">
          Your Warehouse rate for {stepData?.storageSize?.size?.width}’ ×{" "}
          {stepData?.storageSize?.size?.height}’ storage
        </h1>
        <p>
          Enter the address where we will pick up your items. We’ll also send
          your rates via email.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mt-8 md:mt-10 lg:mt-14">
        <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <img className="w-full h-auto" src={wareHouseImg} alt="" />
          <div className="space-y-4 flex flex-col justify-center lg:mr-12">
            <h2 className="font-semibold text-2xl lg:text-3xl">
              {getStoragesWarehouseData?.fee === 0
                ? "No Warehouse Fee                  0"
                : "Warehouse Fee"}
            </h2>
            <p>{getStoragesWarehouseData?.description}</p>
            <span className="mt-10 text-primary font-semibold text-xl md:text-2xl lg:text-3xl">
              ${getStoragesWarehouseData?.fee || 0}
            </span>
            <div
              onClick={() =>
                handleTermSelection({
                  price: getStoragesWarehouseData?.fee || 0,
                })
              }
            >
              <Button className="mr-auto">
                Select Date
                <ArrowRight />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// default initial data
export default WareHouseFee;
