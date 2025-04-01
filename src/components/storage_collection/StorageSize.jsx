// // import storageLengthImg from "@/assets/storage-size.png";
// // import { Skeleton } from "@/components/ui/skeleton";
// // import { GetApiProvider } from "@/context/ApiProvider";
// // import { useContext, useState } from "react";

// // function StorageSize({ onComplete, initialData }) {
// //   const [selectedSize, setSelectedSize] = useState(initialData.size || null);
// //   const [digitalInventory, setDigitalInventory] = useState(false);
// //   const [itemCount, setItemCount] = useState(0);

// //   // get storages size data
// //   const { getStoragesSizeData, isStoragesSizeDataLoading } =
// //     useContext(GetApiProvider);

// //   // handle storage selection without immediate completion
// //   const handleStorageSelection = (size) => {
// //     setSelectedSize(size);
// //   };

// //   // handle digital inventory toggle
// //   const handleDigitalInventoryToggle = (value) => {
// //     setDigitalInventory(value);
// //   };

// //   // handle item count change
// //   const handleItemCountChange = (e) => {
// //     const count = Math.max(0, parseInt(e.target.value) || 0);
// //     setItemCount(count);
// //   };

// //   // handle final submission
// //   const handleSubmit = () => {
// //     if (selectedSize) {
// //       onComplete({
// //         size: selectedSize,
// //         digitalInventory,
// //         itemCount,
// //         digitalInventoryCost: digitalInventory ? itemCount * 0.5 : 0,
// //       });
// //     }
// //   };

// //   return (
// //     <section>
// //       <div>
// //         <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] mb-4 md:mb-5">
// //           Select storage size
// //         </h1>
// //         <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 md:gap-8 items-center justify-center mt-8 md:mt-10 lg:mt-14">
// //           <div className="xl:col-span-7 lg:text-left lg:mr-12">
// //             {/* Storage size options */}
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-3 gap-4 md:gap-5">
// //               {isStoragesSizeDataLoading
// //                 ? Array(6)
// //                     .fill(0)
// //                     .map((_, index) => (
// //                       <div
// //                         key={index}
// //                         className="flex flex-col justify-center text-center items-center gap-4 p-6 rounded-md bg-white shadow-custom relative"
// //                       >
// //                         <Skeleton className="h-8 w-20 mb-4" />
// //                         <Skeleton className="h-6 w-28 mb-2" />
// //                         <Skeleton className="h-6 w-24" />
// //                       </div>
// //                     ))
// //                 : getStoragesSizeData?.map((storageLength) => (
// //                     <div
// //                       key={storageLength.id}
// //                       className={`flex flex-col justify-center text-center items-center gap-4 p-6 rounded-md bg-white shadow-custom relative my-transition group hover:text-white hover:bg-primary cursor-pointer ${
// //                         selectedSize?.id === storageLength.id
// //                           ? "!bg-primary !text-white"
// //                           : ""
// //                       }`}
// //                       onClick={() => handleStorageSelection(storageLength)}
// //                     >
// //                       <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
// //                         {storageLength.height}’ x {storageLength.width}’
// //                       </h2>
// //                       <div className="space-y-3 md:space-y-4 lg:space-y-5">
// //                         <p
// //                           className={`text-sm my-transition group-hover:text-white ${
// //                             selectedSize?.id === storageLength.id
// //                               ? "!bg-primary !text-white"
// //                               : ""
// //                           }`}
// //                         >
// //                           {storageLength.title}
// //                         </p>
// //                         <h3
// //                           className={`text-lg font-medium text-primary my-transition group-hover:text-white ${
// //                             selectedSize?.id === storageLength.id
// //                               ? "!bg-primary !text-white"
// //                               : ""
// //                           }`}
// //                         >
// //                           ${storageLength.price} / Month
// //                         </h3>
// //                       </div>
// //                     </div>
// //                   ))}
// //             </div>

// //             {/* Digital Inventory Section */}
// //             <div className="mt-8 p-6 bg-white rounded-md shadow-custom">
// //               <h2 className="text-xl font-semibold mb-4">Digital Inventory</h2>
// //               <p className="text-sm mb-4">
// //                 Have Your Items Digitally Inventoried with Picture and Title:
// //                 $0.50 per item
// //               </p>
// //               <div className="flex flex-col gap-4">
// //                 <div className="flex gap-4 items-center">
// //                   <button
// //                     className={`px-4 py-2 rounded-md ${
// //                       digitalInventory ? "bg-primary text-white" : "bg-gray-200"
// //                     }`}
// //                     onClick={() => handleDigitalInventoryToggle(true)}
// //                   >
// //                     YES
// //                   </button>
// //                   <button
// //                     className={`px-4 py-2 rounded-md ${
// //                       !digitalInventory
// //                         ? "bg-primary text-white"
// //                         : "bg-gray-200"
// //                     }`}
// //                     onClick={() => handleDigitalInventoryToggle(false)}
// //                   >
// //                     NO
// //                   </button>
// //                 </div>
// //                 {digitalInventory && (
// //                   <div className="flex items-center gap-2">
// //                     <label htmlFor="itemCount" className="text-sm">
// //                       Number of items:
// //                     </label>
// //                     <input
// //                       id="itemCount"
// //                       type="number"
// //                       min="0"
// //                       value={itemCount}
// //                       onChange={handleItemCountChange}
// //                       className="w-20 p-2 border rounded-md"
// //                     />
// //                     <span className="text-sm">
// //                       (${(itemCount * 0.5).toFixed(2)})
// //                     </span>
// //                   </div>
// //                 )}
// //               </div>
// //             </div>

// //             {/* Submit Button */}
// //             <button
// //               onClick={handleSubmit}
// //               disabled={!selectedSize}
// //               className={`mt-6 px-6 py-3 rounded-md text-white ${
// //                 selectedSize ? "bg-primary" : "bg-gray-400 cursor-not-allowed"
// //               }`}
// //             >
// //               Continue
// //             </button>
// //           </div>

// //           {/* Image */}
// //           <img
// //             className="xl:col-span-5 hidden lg:inline-block lg:mx-auto"
// //             src={storageLengthImg}
// //             alt="Storage Size"
// //           />
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// // export default StorageSize;

// import storageLengthImg from "@/assets/storage-size.png";
// import { Skeleton } from "@/components/ui/skeleton";
// import { GetApiProvider } from "@/context/ApiProvider";
// import { useContext, useState } from "react";

// function StorageSize({ onComplete, initialData }) {
//   const [selectedSize, setSelectedSize] = useState(initialData.size || null);
//   const [digitalInventory, setDigitalInventory] = useState(
//     initialData.digitalInventory || false
//   );
//   const [itemCount, setItemCount] = useState(initialData.itemCount || 0);

//   // get storage size data
//   const { getStoragesSizeData, isStoragesSizeDataLoading } =
//     useContext(GetApiProvider);

//   // handle storage selection
//   const handleStorageSelection = (size) => {
//     setSelectedSize(size);
//   };

//   // handle digital inventory toggle
//   const handleDigitalInventoryToggle = (value) => {
//     setDigitalInventory(value);
//     if (!value) setItemCount(0); // Reset count when turning off
//   };

//   // handle item count change
//   const handleItemCountChange = (e) => {
//     const count = Math.max(0, parseInt(e.target.value) || 0);
//     setItemCount(count);
//   };

//   // handle submission
//   const handleSubmit = () => {
//     if (selectedSize) {
//       const digitalInventoryCost = digitalInventory ? itemCount * 0.5 : 0;

//       onComplete({
//         size: selectedSize,
//         digitalInventory,
//         itemCount,
//         digitalInventoryCost,
//       });
//     }
//   };

//   return (
//     <section>
//       <div>
//         <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] mb-4 md:mb-5">
//           Select storage size
//         </h1>
//         <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 md:gap-8 items-center justify-center mt-8 md:mt-10 lg:mt-14">
//           <div className="xl:col-span-7 lg:text-left lg:mr-12">
//             {/* Storage size options */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-3 gap-4 md:gap-5">
//               {isStoragesSizeDataLoading
//                 ? Array(6)
//                     .fill(0)
//                     .map((_, index) => (
//                       <div
//                         key={index}
//                         className="flex flex-col justify-center text-center items-center gap-4 p-6 rounded-md bg-white shadow-custom relative"
//                       >
//                         <Skeleton className="h-8 w-20 mb-4" />
//                         <Skeleton className="h-6 w-28 mb-2" />
//                         <Skeleton className="h-6 w-24" />
//                       </div>
//                     ))
//                 : getStoragesSizeData?.map((storageLength) => (
//                     <div
//                       key={storageLength.id}
//                       className={`flex flex-col justify-center text-center items-center gap-4 p-6 rounded-md bg-white shadow-custom relative my-transition group hover:text-white hover:bg-primary cursor-pointer ${
//                         selectedSize?.id === storageLength.id
//                           ? "!bg-primary !text-white"
//                           : ""
//                       }`}
//                       onClick={() => handleStorageSelection(storageLength)}
//                     >
//                       <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
//                         {storageLength.height}' x {storageLength.width}'
//                       </h2>
//                       <div className="space-y-3 md:space-y-4 lg:space-y-5">
//                         <p
//                           className={`text-sm my-transition group-hover:text-white ${
//                             selectedSize?.id === storageLength.id
//                               ? "!bg-primary !text-white"
//                               : ""
//                           }`}
//                         >
//                           {storageLength.title}
//                         </p>
//                         <h3
//                           className={`text-lg font-medium text-primary my-transition group-hover:text-white ${
//                             selectedSize?.id === storageLength.id
//                               ? "!bg-primary !text-white"
//                               : ""
//                           }`}
//                         >
//                           ${storageLength.price} / Month
//                         </h3>
//                       </div>
//                     </div>
//                   ))}
//             </div>

//             {/* Digital Inventory Section */}
//             <div className="mt-8 p-6 bg-white rounded-md shadow-custom">
//               <h2 className="text-xl font-semibold mb-4">Digital Inventory</h2>
//               <p className="text-sm mb-4">
//                 Have Your Items Digitally Inventoried with Picture and Title:
//                 $0.50 per item
//               </p>
//               <div className="flex flex-col gap-4">
//                 <div className="flex gap-4 items-center">
//                   <button
//                     className={`px-4 py-2 rounded-md ${
//                       digitalInventory ? "bg-primary text-white" : "bg-gray-200"
//                     }`}
//                     onClick={() => handleDigitalInventoryToggle(true)}
//                     type="button"
//                   >
//                     YES
//                   </button>
//                   <button
//                     className={`px-4 py-2 rounded-md ${
//                       !digitalInventory
//                         ? "bg-primary text-white"
//                         : "bg-gray-200"
//                     }`}
//                     onClick={() => handleDigitalInventoryToggle(false)}
//                     type="button"
//                   >
//                     NO
//                   </button>
//                 </div>
//                 {digitalInventory && (
//                   <div className="flex items-center gap-2">
//                     <label htmlFor="itemCount" className="text-sm">
//                       Number of items:
//                     </label>
//                     <input
//                       id="itemCount"
//                       type="number"
//                       min="0"
//                       value={itemCount}
//                       onChange={handleItemCountChange}
//                       className="w-20 p-2 border rounded-md"
//                     />
//                     <span className="text-sm">
//                       (${(itemCount * 0.5).toFixed(2)})
//                     </span>
//                   </div>
//                 )}
//               </div>
//             </div>

//             {/* Order Summary */}
//             {selectedSize && (
//               <div className="mt-8 p-6 bg-white rounded-md shadow-custom">
//                 <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
//                 <div className="space-y-2">
//                   <div className="flex justify-between">
//                     <span>Storage Unit:</span>
//                     <span>${selectedSize.price.toFixed(2)}/month</span>
//                   </div>
//                   {digitalInventory && itemCount > 0 && (
//                     <div className="flex justify-between">
//                       <span>Digital Inventory ({itemCount} items):</span>
//                       <span>${(itemCount * 0.5).toFixed(2)}</span>
//                     </div>
//                   )}
//                   <hr className="my-2" />
//                   <div className="flex justify-between font-semibold text-lg">
//                     <span>Total Cost:</span>
//                     <span>
//                       $
//                       {(
//                         selectedSize.price +
//                         (digitalInventory ? itemCount * 0.5 : 0)
//                       ).toFixed(2)}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Submit Button */}
//             <button
//               onClick={handleSubmit}
//               disabled={!selectedSize}
//               className={`mt-6 px-6 py-3 rounded-md text-white ${
//                 selectedSize ? "bg-primary" : "bg-gray-400 cursor-not-allowed"
//               }`}
//             >
//               Continue
//             </button>
//           </div>

//           {/* Image */}
//           <img
//             className="xl:col-span-5 hidden lg:inline-block lg:mx-auto"
//             src={storageLengthImg}
//             alt="Storage Size"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default StorageSize;
import storageLengthImg from "@/assets/storage-size.png";
import { Skeleton } from "@/components/ui/skeleton";
import { GetApiProvider } from "@/context/ApiProvider";
import { useContext, useState } from "react";

function StorageSize({ onComplete, initialData }) {
  const [selectedSize, setSelectedSize] = useState(initialData.size || null);
  const [digitalInventory, setDigitalInventory] = useState(
    initialData.digitalInventory !== undefined
      ? initialData.digitalInventory
      : true
  );
  const [itemCount, setItemCount] = useState(1);
  console.log(initialData);
  // get storage size data
  const { getStoragesSizeData, isStoragesSizeDataLoading } =
    useContext(GetApiProvider);

  // handle storage selection
  const handleStorageSelection = (size) => {
    setSelectedSize(size);
  };

  // handle digital inventory toggle
  const handleDigitalInventoryToggle = (value) => {
    setDigitalInventory(value);
    if (!value) setItemCount(0); // Reset count when turning off
  };

  // handle item count change
  const handleItemCountChange = (e) => {
    const count = Math.max(0, parseInt(e.target.value) || 0);
    setItemCount(count);
  };

  // handle submission
  const handleSubmit = () => {
    if (selectedSize) {
      const digitalInventoryCost = digitalInventory ? itemCount * 0.5 : 0;

      onComplete({
        size: selectedSize,
        digitalInventory,
        itemCount,
        digitalInventoryCost,
      });
    }
  };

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
                ? Array(6)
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
                : getStoragesSizeData?.map((storageLength) => (
                    <div
                      key={storageLength.id}
                      className={`flex flex-col justify-center text-center items-center gap-4 p-6 rounded-md bg-white shadow-custom relative my-transition group hover:text-white hover:bg-primary cursor-pointer ${
                        selectedSize?.id === storageLength.id
                          ? "!bg-primary !text-white"
                          : ""
                      }`}
                      onClick={() => handleStorageSelection(storageLength)}
                    >
                      <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                        {storageLength.height}' x {storageLength.width}'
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
                          ${storageLength.price.toFixed(2)} / Month
                        </h3>
                      </div>
                    </div>
                  ))}
            </div>

            {/* Digital Inventory Section */}
            <div className="mt-8 p-6 bg-white rounded-md shadow-custom">
              <h2 className="text-xl font-semibold mb-4">Digital Inventory</h2>
              <p className="text-sm mb-4">
                Have Your Items Digitally Inventoried with Picture and Title:
                $0.50 per item (one-time fee)
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex gap-4 items-center">
                  <button
                    className={`px-4 py-2 rounded-md ${
                      digitalInventory ? "bg-primary text-white" : "bg-gray-200"
                    }`}
                    onClick={() => handleDigitalInventoryToggle(true)}
                    type="button"
                  >
                    YES
                  </button>
                  <button
                    className={`px-4 py-2 rounded-md ${
                      !digitalInventory
                        ? "bg-primary text-white"
                        : "bg-gray-200"
                    }`}
                    onClick={() => handleDigitalInventoryToggle(false)}
                    type="button"
                  >
                    NO
                  </button>
                </div>
                {digitalInventory && (
                  <div className="flex items-center gap-2">
                    <label htmlFor="itemCount" className="text-sm">
                      Estimated Number of Items:
                    </label>
                    <input
                      id="itemCount"
                      type="number"
                      min="0"
                      value={itemCount}
                      onChange={handleItemCountChange}
                      className="w-20 p-2 border rounded-md"
                    />
                    <span className="text-sm">
                      (${(itemCount * 0.5).toFixed(2)})
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Order Summary */}
            {selectedSize && (
              <div className="mt-8 p-6 bg-white rounded-md shadow-custom">
                <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Storage Unit:</span>
                    <span>${selectedSize.price.toFixed(2)}/month</span>
                  </div>
                  {digitalInventory && itemCount > 0 && (
                    <div className="flex justify-between">
                      <span>Digital Inventory ({itemCount} items):</span>
                      <span>${(itemCount * 0.5).toFixed(2)}</span>
                    </div>
                  )}
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total Cost:</span>
                    <span>
                      $
                      {(
                        selectedSize.price +
                        (digitalInventory ? itemCount * 0.5 : 0)
                      ).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!selectedSize}
              className={`mt-6 px-6 py-3 rounded-md text-white ${
                selectedSize ? "bg-primary" : "bg-gray-400 cursor-not-allowed"
              }`}
            >
              Continue
            </button>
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
