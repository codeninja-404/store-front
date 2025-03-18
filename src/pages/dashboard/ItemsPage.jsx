// // import { Helmet } from "react-helmet-async";
// // import PageTitle from "@/shared/PageTitle";
// // import { useState } from "react";
// // import { Input } from "@/components/ui/input";
// // import { Button } from "@/components/ui/button";
// // import { useGetProductsQuery } from "@/services/api/pages/productSlice";

// // // Static data for storage items with more details
// // const staticItems = [
// //   {
// //     id: 1,
// //     name: "Rhodes Chelsea Boot in Black",
// //     price: "$125.00",
// //     image: "https://picsum.photos/200/200?random=1",
// //     description:
// //       "Classic black Chelsea boot with a sleek design, stored for seasonal use.",
// //     colors: ["Black", "Brown", "Gray"],
// //     quantity: 5,
// //     location: "Shelf A-12",
// //     category: "Footwear",
// //     condition: "Like New",
// //     storedSince: "2024-01-15",
// //   },
// //   {
// //     id: 2,
// //     name: "Brown Leather Boot",
// //     price: "$150.00",
// //     image: "https://picsum.photos/200/200?random=2",
// //     description:
// //       "Rugged brown leather boot with durable stitching, kept for outdoor gear.",
// //     colors: ["Brown", "Tan", "Olive"],
// //     quantity: 3,
// //     location: "Box B-5",
// //     category: "Footwear",
// //     condition: "Light Wear",
// //     storedSince: "2023-11-20",
// //   },
// //   {
// //     id: 3,
// //     name: "Gray Suede Boot",
// //     price: "$130.00",
// //     image: "https://picsum.photos/200/200?random=3",
// //     description:
// //       "Stylish gray suede boot with a soft finish, stored for casual wear.",
// //     colors: ["Gray", "Navy", "Black"],
// //     quantity: 4,
// //     location: "Shelf C-3",
// //     category: "Footwear",
// //     condition: "New",
// //     storedSince: "2024-03-10",
// //   },
// //   {
// //     id: 4,
// //     name: "Tan Desert Boot",
// //     price: "$110.00",
// //     image: "https://picsum.photos/200/200?random=4",
// //     description:
// //       "Lightweight tan desert boot with a comfortable insole, held for travel.",
// //     colors: ["Tan", "Beige", "Sand"],
// //     quantity: 6,
// //     location: "Box D-8",
// //     category: "Footwear",
// //     condition: "Good",
// //     storedSince: "2023-09-05",
// //   },
// //   {
// //     id: 5,
// //     name: "Black Ankle Boot",
// //     price: "$140.00",
// //     image: "https://picsum.photos/200/200?random=5",
// //     description:
// //       "Elegant black ankle boot with a modern heel, stored for formal events.",
// //     colors: ["Black", "Dark Gray", "Charcoal"],
// //     quantity: 2,
// //     location: "Shelf E-1",
// //     category: "Footwear",
// //     condition: "Like New",
// //     storedSince: "2024-02-25",
// //   },
// //   {
// //     id: 6,
// //     name: "Olive Green Boot",
// //     price: "$135.00",
// //     image: "https://picsum.photos/200/200?random=6",
// //     description:
// //       "Earthy olive green boot with a rugged sole, kept for outdoor use.",
// //     colors: ["Olive", "Khaki", "Forest Green"],
// //     quantity: 7,
// //     location: "Box F-4",
// //     category: "Footwear",
// //     condition: "Moderate Wear",
// //     storedSince: "2023-12-12",
// //   },
// //   {
// //     id: 7,
// //     name: "Navy Blue Boot",
// //     price: "$145.00",
// //     image: "https://picsum.photos/200/200?random=7",
// //     description:
// //       "Sophisticated navy blue boot with a polished finish, stored for evenings.",
// //     colors: ["Navy", "Blue", "Indigo"],
// //     quantity: 3,
// //     location: "Shelf G-9",
// //     category: "Footwear",
// //     condition: "New",
// //     storedSince: "2024-01-30",
// //   },
// // ];

// // const ItemsPage = () => {
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const itemsPerPage = 6;
// //   const { data, isLoading } = useGetProductsQuery();

// //   // Filter items based on search term
// //   const filteredItems = staticItems.filter((item) =>
// //     item.name.toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   // Pagination logic
// //   const indexOfLastItem = currentPage * itemsPerPage;
// //   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
// //   const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
// //   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

// //   // Handle page change
// //   const paginate = (pageNumber) => setCurrentPage(pageNumber);

// //   // Search handler
// //   const handleSearch = (e) => {
// //     setSearchTerm(e.target.value);
// //     setCurrentPage(1); // Reset to first page on search
// //   };

// //   return (
// //     <div className=" min-h-screen">
// //       <Helmet>
// //         <title>Storage Room - Inventory</title>
// //       </Helmet>
// //       <div className="">
// //         <PageTitle title="Storage Inventory" />

// //         {/* Search Input */}
// //         <div className="mb-8">
// //           <Input
// //             type="text"
// //             placeholder="Search inventory items..."
// //             value={searchTerm}
// //             onChange={handleSearch}
// //             className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// //           />
// //         </div>

// //         {/* Items Grid */}
// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //           {currentItems.length > 0 ? (
// //             currentItems.map((item) => (
// //               <div
// //                 key={item.id}
// //                 className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
// //               >
// //                 <div className="relative">
// //                   <img
// //                     src={item.image}
// //                     alt={item.name}
// //                     className="w-full h-64 object-cover rounded-t-2xl"
// //                   />
// //                   <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// //                     {item.category}
// //                   </div>
// //                 </div>
// //                 <div className="p-5">
// //                   <h3 className="text-xl font-semibold text-gray-800 mb-2">
// //                     {item.name}
// //                   </h3>
// //                   <p className="text-gray-500 text-sm mb-4 line-clamp-2">
// //                     {item.description}
// //                   </p>

// //                   <div className="space-y-2 mb-4">
// //                     <div className="flex justify-between items-center">
// //                       <span className="text-sm text-gray-600 font-medium">
// //                         Estimated Value:
// //                       </span>
// //                       <span className="text-sm font-semibold text-indigo-600">
// //                         {item.price}
// //                       </span>
// //                     </div>
// //                     <div className="flex justify-between items-center">
// //                       <span className="text-sm text-gray-600 font-medium">
// //                         Quantity:
// //                       </span>
// //                       <span className="text-sm font-semibold text-gray-800">
// //                         {item.quantity}
// //                       </span>
// //                     </div>
// //                     <div className="flex justify-between items-center">
// //                       <span className="text-sm text-gray-600 font-medium">
// //                         Location:
// //                       </span>
// //                       <span className="text-sm font-semibold text-gray-800">
// //                         {item.location}
// //                       </span>
// //                     </div>
// //                     <div className="flex justify-between items-center">
// //                       <span className="text-sm text-gray-600 font-medium">
// //                         Condition:
// //                       </span>
// //                       <span className="text-sm font-semibold text-gray-800">
// //                         {item.condition}
// //                       </span>
// //                     </div>
// //                     <div className="flex justify-between items-center">
// //                       <span className="text-sm text-gray-600 font-medium">
// //                         Stored Since:
// //                       </span>
// //                       <span className="text-sm font-semibold text-gray-800">
// //                         {item.storedSince}
// //                       </span>
// //                     </div>
// //                   </div>

// //                   <div className="flex flex-wrap gap-2">
// //                     {item.colors.map((color, index) => (
// //                       <span
// //                         key={index}
// //                         className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
// //                       >
// //                         {color}
// //                       </span>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //             ))
// //           ) : (
// //             <p className="text-center col-span-full text-gray-500 text-lg">
// //               No items found in storage.
// //             </p>
// //           )}
// //         </div>

// //         {/* Pagination */}
// //         {totalPages > 1 && (
// //           <div className="mt-10 flex justify-center gap-3">
// //             {Array.from({ length: totalPages }, (_, i) => i + 1).map(
// //               (number) => (
// //                 <Button
// //                   key={number}
// //                   onClick={() => paginate(number)}
// //                   className={
// //                     currentPage === number
// //                       ? "bg-indigo-600 text-white border-indigo-600"
// //                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
// //                   }
// //                   variant="outline"
// //                   size="sm"
// //                 >
// //                   {number}
// //                 </Button>
// //               )
// //             )}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ItemsPage;

// import { Helmet } from "react-helmet-async";
// import PageTitle from "@/shared/PageTitle";
// import { useState } from "react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { useGetProductsQuery } from "@/services/api/pages/productSlice";

// const ItemsPage = () => {
//   const [searchTerm, setSearchTerm] = useState(""); // Search term state
//   const [currentPage, setCurrentPage] = useState(1); // Current page state
//   const itemsPerPage = 6; // Define how many items per page

//   const { data, isLoading, isError } = useGetProductsQuery();
//   console.log(data);
//   // If data is empty, display no items message
//   const items = data && data?.data?.length > 0 ? data : []; // Fallback to empty array if no data

//   // Filter items based on search term
//   const filteredItems = items.filter((item) =>
//     item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // Pagination logic
//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

//   // Handle page change
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   // Search handler
//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//     setCurrentPage(1); // Reset to first page on search
//   };

//   return (
//     <div className="min-h-screen">
//       <Helmet>
//         <title>Storage Room - Inventory</title>
//       </Helmet>
//       <div className="">
//         <PageTitle title="Storage Inventory" />

//         {/* Search Input */}
//         <div className="mb-8">
//           <Input
//             type="text"
//             placeholder="Search inventory items..."
//             value={searchTerm}
//             onChange={handleSearch}
//             className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
//           />
//         </div>

//         {/* Items Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//           {isLoading ? (
//             <p className="text-center col-span-full text-gray-500 text-lg">
//               Loading...
//             </p>
//           ) : isError ? (
//             <p className="text-center col-span-full text-gray-500 text-lg">
//               Error loading items.
//             </p>
//           ) : currentItems.length > 0 ? (
//             currentItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
//               >
//                 <div className="relative">
//                   <img
//                     src={item.img_url}
//                     alt={item.product_name}
//                     className="w-full h-64 object-cover rounded-t-2xl"
//                   />
//                   <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
//                     {item.category}
//                   </div>
//                 </div>
//                 <div className="p-5">
//                   <h3 className="text-xl font-semibold text-gray-800 mb-2">
//                     {item.product_name}
//                   </h3>
//                   <p
//                     className="text-gray-500 text-sm mb-4 line-clamp-2"
//                     dangerouslySetInnerHTML={{ __html: item.description }}
//                   ></p>

//                   <div className="space-y-2 mb-4">
//                     <div className="flex justify-between items-center">
//                       <span className="text-sm text-gray-600 font-medium">
//                         Estimated Value:
//                       </span>
//                       <span className="text-sm font-semibold text-indigo-600">
//                         ${item.estimate_value}
//                       </span>
//                     </div>
//                     <div className="flex justify-between items-center">
//                       <span className="text-sm text-gray-600 font-medium">
//                         Quantity:
//                       </span>
//                       <span className="text-sm font-semibold text-gray-800">
//                         {item.quantity}
//                       </span>
//                     </div>
//                     <div className="flex justify-between items-center">
//                       <span className="text-sm text-gray-600 font-medium">
//                         Location:
//                       </span>
//                       <span className="text-sm font-semibold text-gray-800">
//                         {item.location}
//                       </span>
//                     </div>
//                     <div className="flex justify-between items-center">
//                       <span className="text-sm text-gray-600 font-medium">
//                         Condition:
//                       </span>
//                       <span className="text-sm font-semibold text-gray-800">
//                         {item.condition}
//                       </span>
//                     </div>
//                     <div className="flex justify-between items-center">
//                       <span className="text-sm text-gray-600 font-medium">
//                         Stored Since:
//                       </span>
//                       <span className="text-sm font-semibold text-gray-800">
//                         {item.stored_since}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     <span className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full">
//                       {item.color}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p className="text-center col-span-full text-gray-500 text-lg">
//               No items found in storage.
//             </p>
//           )}
//         </div>

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="mt-10 flex justify-center gap-3">
//             {Array.from({ length: totalPages }, (_, i) => i + 1).map(
//               (number) => (
//                 <Button
//                   key={number}
//                   onClick={() => paginate(number)}
//                   className={
//                     currentPage === number
//                       ? "bg-indigo-600 text-white border-indigo-600"
//                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//                   }
//                   variant="outline"
//                   size="sm"
//                 >
//                   {number}
//                 </Button>
//               )
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ItemsPage;

import { Helmet } from "react-helmet-async";
import PageTitle from "@/shared/PageTitle";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useGetProductsQuery } from "@/services/api/pages/productSlice";
import { Loader2 } from "lucide-react";

const ItemsPage = () => {
  const [searchTerm, setSearchTerm] = useState(""); // Search term state
  const [currentPage, setCurrentPage] = useState(1); // Current page state
  const itemsPerPage = 6; // Define how many items per page

  const { data, isLoading, isError } = useGetProductsQuery();

  // Extract data from the API response (checking data?.data to handle optional chaining)
  const items = data?.data || []; // Fallback to empty array if no data is found

  // Filter items based on search term
  const filteredItems = items.filter((item) =>
    item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  // Handle page change
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Search handler
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Storage Room - Inventory</title>
      </Helmet>
      <div className="">
        <PageTitle title="Storage Inventory" />

        {/* Search Input */}
        <div className="mb-8">
          <Input
            type="text"
            placeholder="Search inventory items..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
          />
        </div>

        {/* Items Grid */}

        {isLoading ? (
          <div className=" mx-auto h-[400px] w-[400px] flex justify-center items-center">
            <Loader2 className="animate-spin size-16 text-my-primary mx-auto " />
          </div>
        ) : isError ? (
          <p className="text-center col-span-full text-gray-500 text-lg">
            Error loading items.
          </p>
        ) : items.length === 0 ? (
          <p className="text-center col-span-full text-gray-500 text-lg">
            No products available.
          </p>
        ) : currentItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
              >
                <div className="relative">
                  <img
                    src={item.img_url}
                    alt={item.product_name}
                    className="w-full h-64 object-cover rounded-t-2xl"
                  />
                  <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {item.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {item.product_name}
                  </h3>
                  <p
                    className="text-gray-500 text-sm mb-4 line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: item.description }}
                  ></p>

                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 font-medium">
                        Estimated Value:
                      </span>
                      <span className="text-sm font-semibold text-indigo-600">
                        ${item.estimate_value}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 font-medium">
                        Quantity:
                      </span>
                      <span className="text-sm font-semibold text-gray-800">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 font-medium">
                        Location:
                      </span>
                      <span className="text-sm font-semibold text-gray-800">
                        {item.location}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 font-medium">
                        Condition:
                      </span>
                      <span className="text-sm font-semibold text-gray-800">
                        {item.condition}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 font-medium">
                        Stored Since:
                      </span>
                      <span className="text-sm font-semibold text-gray-800">
                        {item.stored_since}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.color.split(",").map((color, index) => (
                      <span
                        key={index}
                        className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center col-span-full text-gray-500 text-lg">
            No matching products found.
          </p>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-3">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(
              (number) => (
                <Button
                  key={number}
                  onClick={() => paginate(number)}
                  className={
                    currentPage === number
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                  }
                  variant="outline"
                  size="sm"
                >
                  {number}
                </Button>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemsPage;
