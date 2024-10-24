import { useGetPicupDeliveryInformationQuery } from "@/services/api/pages/storage/storagesSlice";
import { useState } from "react";

const deliveryMethodsData = [
  {
    id: 1,
    method: "You will deliver",
    description:
      "Receive a 3 hour arrival window the day before your appointment. The earliest possible arrival is at 7 AM and the latest possible arrival is at 3 PM.",
  },
  {
    id: 2,
    method: "Add Pickup Service",
    description:
      "Receive a 3 hour arrival window the day before your appointment. The earliest possible arrival is at 7 AM and the latest possible arrival is at 3 PM.",
  },
];

function DeliveryMethod({ onComplete, initialData }) {
  const [deliveryMethod, setDeliveryMethod] = useState(
    initialData?.deliveryMethod || null
  );

  const handleDeliveryMethod = (method) => {
    setDeliveryMethod(method);
    onComplete({
      id: method.id,
      method: method.method,
      charge: method?.charge,
      discount_charge: method?.discount_charge,
      discount_percentage: method?.discount_percentage,
    });
  };

  // get pickup method data
  const { data: getPickupMethodData } = useGetPicupDeliveryInformationQuery();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center">
        Choose Delivery Method
      </h2>
      <div className="grid grid-cols-2 gap-8 max-w-3xl mx-auto">
        {deliveryMethodsData.map((method) => (
          <div
            key={method.id}
            className={`border rounded-md p-4 mb-4 cursor-pointer my-transition hover:bg-primary group ${
              deliveryMethod?.id === method.id ? "bg-primary" : "bg-white"
            }`}
            onClick={() => {
              handleDeliveryMethod({
                id: method.id,
                method: method.method,
                charge: getPickupMethodData?.charge,
                discount_charge: getPickupMethodData?.discount_charge,
                discount_percentage: getPickupMethodData?.discount_percentage,
              });
            }}
          >
            <h3 className="font-bold text-xl mb-3 group-hover:text-white">
              {method.method}
            </h3>
            <p className="group-hover:text-gray-50">{method.description}</p>
            {method?.method === "Add Pickup Service" && (
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800 group-hover:text-white mt-2 text-lg">
                    <del>${getPickupMethodData?.charge}</del>
                  </p>
                  <p className="font-semibold text-black group-hover:text-white mt-2 text-2xl">
                    ${getPickupMethodData?.discount_charge}
                  </p>
                </div>
                <strong className="">
                  {getPickupMethodData?.discount_percentage}%
                </strong>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DeliveryMethod;
