// // // // // import { Helmet } from "react-helmet-async";
// // // // // import PageTitle from "@/shared/PageTitle";
// // // // // import { useState } from "react";
// // // // // import { Input } from "@/components/ui/input";
// // // // // import { Button } from "@/components/ui/button";
// // // // // import { useGetProductsQuery } from "@/services/api/pages/productSlice";
// // // // // import { Loader2 } from "lucide-react";

// // // // // const ItemsPage = () => {
// // // // //   const [searchTerm, setSearchTerm] = useState(""); // Search term state
// // // // //   const [currentPage, setCurrentPage] = useState(1); // Current page state
// // // // //   const itemsPerPage = 6; // Define how many items per page

// // // // //   const { data, isLoading, isError } = useGetProductsQuery();

// // // // //   // Extract data from the API response (checking data?.data to handle optional chaining)
// // // // //   const items = data?.data || []; // Fallback to empty array if no data is found

// // // // //   // Filter items based on search term
// // // // //   const filteredItems = items.filter((item) =>
// // // // //     item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
// // // // //   );

// // // // //   // Pagination logic
// // // // //   const indexOfLastItem = currentPage * itemsPerPage;
// // // // //   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
// // // // //   const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
// // // // //   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

// // // // //   // Handle page change
// // // // //   const paginate = (pageNumber) => setCurrentPage(pageNumber);

// // // // //   // Search handler
// // // // //   const handleSearch = (e) => {
// // // // //     setSearchTerm(e.target.value);
// // // // //     setCurrentPage(1); // Reset to first page on search
// // // // //   };

// // // // //   return (
// // // // //     <div className="min-h-screen">
// // // // //       <Helmet>
// // // // //         <title>Storage Room - Inventory</title>
// // // // //       </Helmet>
// // // // //       <div className="">
// // // // //         <PageTitle title="Storage Inventory" />

// // // // //         {/* Search Input */}
// // // // //         <div className="mb-8">
// // // // //           <Input
// // // // //             type="text"
// // // // //             placeholder="Search inventory items..."
// // // // //             value={searchTerm}
// // // // //             onChange={handleSearch}
// // // // //             className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// // // // //           />
// // // // //         </div>

// // // // //         {/* Items Grid */}

// // // // //         {isLoading ? (
// // // // //           <div className=" mx-auto h-[400px] w-[400px] flex justify-center items-center">
// // // // //             <Loader2 className="animate-spin size-16 text-my-primary mx-auto " />
// // // // //           </div>
// // // // //         ) : isError ? (
// // // // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // // // //             Error loading items.
// // // // //           </p>
// // // // //         ) : items.length === 0 ? (
// // // // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // // // //             No products available.
// // // // //           </p>
// // // // //         ) : currentItems.length > 0 ? (
// // // // //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// // // // //             {currentItems.map((item) => (
// // // // //               <div
// // // // //                 key={item.id}
// // // // //                 className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 overflow-hidden"
// // // // //               >
// // // // //                 <div className="relative">
// // // // //                   <img
// // // // //                     src={item.img_url}
// // // // //                     alt={item.product_name}
// // // // //                     className="w-full h-64 object-cover rounded-t-2xl"
// // // // //                   />
// // // // //                   <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// // // // //                     {item.category}
// // // // //                   </div>
// // // // //                 </div>
// // // // //                 <div className="p-5">
// // // // //                   <h3 className="text-xl font-semibold text-gray-800 mb-2">
// // // // //                     {item.product_name}
// // // // //                   </h3>
// // // // //                   <p
// // // // //                     className="text-gray-500 text-sm mb-4 line-clamp-2"
// // // // //                     dangerouslySetInnerHTML={{ __html: item.description }}
// // // // //                   ></p>

// // // // //                   <div className="space-y-2 mb-4">
// // // // //                     <div className="flex justify-between items-center">
// // // // //                       <span className="text-sm text-gray-600 font-medium">
// // // // //                         Estimated Value:
// // // // //                       </span>
// // // // //                       <span className="text-sm font-semibold text-indigo-600">
// // // // //                         ${item.estimate_value}
// // // // //                       </span>
// // // // //                     </div>
// // // // //                     <div className="flex justify-between items-center">
// // // // //                       <span className="text-sm text-gray-600 font-medium">
// // // // //                         Quantity:
// // // // //                       </span>
// // // // //                       <span className="text-sm font-semibold text-gray-800">
// // // // //                         {item.quantity}
// // // // //                       </span>
// // // // //                     </div>
// // // // //                     <div className="flex justify-between items-center">
// // // // //                       <span className="text-sm text-gray-600 font-medium">
// // // // //                         Location:
// // // // //                       </span>
// // // // //                       <span className="text-sm font-semibold text-gray-800">
// // // // //                         {item.location}
// // // // //                       </span>
// // // // //                     </div>
// // // // //                     <div className="flex justify-between items-center">
// // // // //                       <span className="text-sm text-gray-600 font-medium">
// // // // //                         Condition:
// // // // //                       </span>
// // // // //                       <span className="text-sm font-semibold text-gray-800">
// // // // //                         {item.condition}
// // // // //                       </span>
// // // // //                     </div>
// // // // //                     <div className="flex justify-between items-center">
// // // // //                       <span className="text-sm text-gray-600 font-medium">
// // // // //                         Stored Since:
// // // // //                       </span>
// // // // //                       <span className="text-sm font-semibold text-gray-800">
// // // // //                         {item.stored_since}
// // // // //                       </span>
// // // // //                     </div>
// // // // //                   </div>

// // // // //                   <div className="flex flex-wrap gap-2">
// // // // //                     {item.color.split(",").map((color, index) => (
// // // // //                       <span
// // // // //                         key={index}
// // // // //                         className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
// // // // //                       >
// // // // //                         {color}
// // // // //                       </span>
// // // // //                     ))}
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             ))}
// // // // //           </div>
// // // // //         ) : (
// // // // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // // // //             No matching products found.
// // // // //           </p>
// // // // //         )}

// // // // //         {/* Pagination */}
// // // // //         {totalPages > 1 && (
// // // // //           <div className="mt-10 flex justify-center gap-3">
// // // // //             {Array.from({ length: totalPages }, (_, i) => i + 1).map(
// // // // //               (number) => (
// // // // //                 <Button
// // // // //                   key={number}
// // // // //                   onClick={() => paginate(number)}
// // // // //                   className={
// // // // //                     currentPage === number
// // // // //                       ? "bg-indigo-600 text-white border-indigo-600"
// // // // //                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
// // // // //                   }
// // // // //                   variant="outline"
// // // // //                   size="sm"
// // // // //                 >
// // // // //                   {number}
// // // // //                 </Button>
// // // // //               )
// // // // //             )}
// // // // //           </div>
// // // // //         )}
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default ItemsPage;
// // // // import { Helmet } from "react-helmet-async";
// // // // import PageTitle from "@/shared/PageTitle";
// // // // import { useState } from "react";
// // // // import { Input } from "@/components/ui/input";
// // // // import { Button } from "@/components/ui/button";
// // // // import { useGetProductsQuery } from "@/services/api/pages/productSlice";
// // // // import { Loader2, ArrowLeft, DollarSign, Boxes } from "lucide-react";
// // // // import {
// // // //   Dialog,
// // // //   DialogContent,
// // // //   DialogHeader,
// // // //   DialogTitle,
// // // //   DialogFooter,
// // // // } from "@/components/ui/dialog";
// // // // import { Calendar } from "@/components/ui/calendar";
// // // // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// // // // import { Label } from "@/components/ui/label";
// // // // import { isSameDay } from "date-fns";
// // // // import {
// // // //   useReturnAllItemMutation,
// // // //   useReturnItemMutation,
// // // // } from "@/services/api/pages/dasrboard/returnSlice";
// // // // import toast from "react-hot-toast";
// // // // import { useGetHolidaysQuery } from "@/services/api/pages/dasrboard/holidaySlice";
// // // // import {
// // // //   useCreateAllConsignItemsMutation,
// // // //   useCreateConsignItemMutation,
// // // // } from "@/services/api/pages/dasrboard/consignSlice";
// // // // import ItemDeliveryModal from "./ItemDeliveryModal";

// // // // // const holidays1 = [
// // // // //   { date: "2025-04-21", reason: "Eid-ul-Fitr" },
// // // // //   { date: "2025-05-01", reason: "Labor Day" },
// // // // //   { date: "2025-08-15", reason: "Independence Day" },
// // // // // ];

// // // // const ItemsPage = () => {
// // // //   const [searchTerm, setSearchTerm] = useState("");
// // // //   const [currentPage, setCurrentPage] = useState(1);
// // // //   const [calendarOpen, setCalendarOpen] = useState(false);
// // // //   const [consignDialogOpen, setConsignDialogOpen] = useState(false);
// // // //   const [selectedDate, setSelectedDate] = useState(null);
// // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // //   const [returnType, setReturnType] = useState("Pick Up");
// // // //   const [consignMethod, setConsignMethod] = useState("auction");
// // // //   const [consignPrice, setConsignPrice] = useState("");
// // // //   const [isOpen, setIsOpen] = useState(false);
// // // //   const itemsPerPage = 6;

// // // //   const { data, isLoading, isError } = useGetProductsQuery();
// // // //   const [makeItemReturn] = useReturnItemMutation();
// // // //   const [makeAllItemReturn] = useReturnAllItemMutation();
// // // //   const [makeItemConsign] = useCreateConsignItemMutation();
// // // //   const [makeAllItemConsign] = useCreateAllConsignItemsMutation();
// // // //   const items = data?.data || [];

// // // //   const filteredItems = items.filter((item) =>
// // // //     item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
// // // //   );
// // // //   const {
// // // //     data: holidays,
// // // //     isLoading: holidayLoading,
// // // //     isError: holidayError,
// // // //   } = useGetHolidaysQuery();

// // // //   const holidayDates = holidays?.map((holiday) => new Date(holiday.date));

// // // //   const indexOfLastItem = currentPage * itemsPerPage;
// // // //   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
// // // //   const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
// // // //   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

// // // //   const paginate = (pageNumber) => setCurrentPage(pageNumber);

// // // //   const handleSearch = (e) => {
// // // //     setSearchTerm(e.target.value);
// // // //     setCurrentPage(1);
// // // //   };

// // // //   // Handle Return Item
// // // //   const handleReturnItem = (item) => {
// // // //     setSelectedItem(item);
// // // //     setCalendarOpen(true);
// // // //   };

// // // //   // Handle Return All Items
// // // //   const handleReturnAllItems = () => {
// // // //     setSelectedItem(null);
// // // //     setCalendarOpen(true);
// // // //   };

// // // //   // Handle Sell on Consign.com
// // // //   const handleSellItem = (item) => {
// // // //     setSelectedItem(item);
// // // //     setConsignDialogOpen(true);
// // // //   };

// // // //   // Handle Sell All Items
// // // //   const handleSellAllItems = () => {
// // // //     setSelectedItem(null);
// // // //     setConsignDialogOpen(true);
// // // //   };

// // // //   const handleDeliveryItem = () => {
// // // //     if (selectedDate === null) {
// // // //       toast.error("Please select Date");
// // // //       return setReturnType("Pick Up");
// // // //     }

// // // //     setCalendarOpen(false);
// // // //     setSelectedDate(null);
// // // //     setReturnType("Pick Up");
// // // //     setIsOpen(true);
// // // //   };

// // // //   // Submit Return Request
// // // //   const handleReturnSubmit = async () => {
// // // //     if (!selectedDate) return;
// // // //     const returnData = {
// // // //       items: selectedItem ? selectedItem : null,
// // // //       date: selectedDate,
// // // //       type: returnType,
// // // //       isFullReturn: !selectedItem,
// // // //     };

// // // //     try {
// // // //       const formData = new FormData();
// // // //       if (selectedItem) {
// // // //         formData.append("product_id", selectedItem.id);
// // // //       }
// // // //       formData.append("delivery_type", returnData.type);
// // // //       const rawDate = new Date(returnData.date);
// // // //       const formattedDateTime = rawDate.toISOString().split(".")[0];
// // // //       formData.append("delivery_time", formattedDateTime);

// // // //       if (selectedItem) {
// // // //         const result = await makeItemReturn(formData).unwrap();
// // // //         if (result.data) {
// // // //           toast.success("Item added for Return");
// // // //         }
// // // //       } else {
// // // //         const result = await makeAllItemReturn(formData).unwrap();
// // // //         if (result.message) {
// // // //           toast.success("All Items added for Return");
// // // //         }
// // // //       }

// // // //       setCalendarOpen(false);
// // // //       setSelectedDate(null);
// // // //       setReturnType("Pick Up");
// // // //     } catch (error) {
// // // //       console.error("Error scheduling return:", error);
// // // //       toast.error("Something went wrong");
// // // //     }
// // // //   };

// // // //   // Submit Consignment Request
// // // //   const handleConsignSubmit = async () => {
// // // //     const consignData = {
// // // //       items: selectedItem ? [selectedItem] : items,
// // // //       method: consignMethod,
// // // //       price: consignMethod === "price" ? consignPrice : 0,
// // // //       isFullConsignment: !selectedItem,
// // // //     };
// // // //     try {
// // // //       const formData = new FormData();
// // // //       if (consignData.items.length === 1) {
// // // //         formData.append("product_id", consignData.items[0].id);
// // // //       }
// // // //       formData.append("sell_type", consignData.method);
// // // //       formData.append("price", consignData.price);

// // // //       if (consignData.items.length === 1) {
// // // //         const result = await makeItemConsign(formData).unwrap();
// // // //         if (result.data) {
// // // //           toast.success("Item added for consignment");
// // // //         }
// // // //       } else {
// // // //         const result = await makeAllItemConsign(formData).unwrap();
// // // //         if (result.message) {
// // // //           toast.success("All Items added for consignment");
// // // //         }
// // // //       }

// // // //       setConsignDialogOpen(false);
// // // //       setConsignMethod("auction");
// // // //       setConsignPrice("");
// // // //     } catch (error) {
// // // //       console.error("Error submitting consignment:", error);
// // // //       toast.error("Something went wrong");
// // // //     }
// // // //   };

// // // //   return (
// // // //     <div className="min-h-screen">
// // // //       <Helmet>
// // // //         <title>Storage Room - Inventory</title>
// // // //       </Helmet>
// // // //       <div className="">
// // // //         <PageTitle title="Storage Inventory" />

// // // //         {/* Search Input and Sell All/Return All Buttons */}
// // // //         <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
// // // //           <Input
// // // //             type="text"
// // // //             placeholder="Search inventory items..."
// // // //             value={searchTerm}
// // // //             onChange={handleSearch}
// // // //             className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// // // //           />
// // // //           <div className="flex gap-2">
// // // //             <Button
// // // //               onClick={() => handleReturnAllItems()}
// // // //               className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
// // // //             >
// // // //               <Boxes className="mr-2 h-4 w-4" /> Return All Items
// // // //             </Button>
// // // //             <Button
// // // //               onClick={handleSellAllItems}
// // // //               className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
// // // //             >
// // // //               <DollarSign className="mr-2 h-4 w-4" /> Sell All Items
// // // //             </Button>
// // // //           </div>
// // // //         </div>

// // // //         {/* Items Grid */}
// // // //         {isLoading || holidayLoading ? (
// // // //           <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
// // // //             <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
// // // //           </div>
// // // //         ) : isError || holidayError ? (
// // // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // // //             Error loading items.
// // // //           </p>
// // // //         ) : items.length === 0 ? (
// // // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // // //             No products available.
// // // //           </p>
// // // //         ) : currentItems.length > 0 ? (
// // // //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// // // //             {currentItems.map((item) => (
// // // //               <div
// // // //                 key={item.id}
// // // //                 className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
// // // //               >
// // // //                 <div className="relative">
// // // //                   <img
// // // //                     src={item.img_url}
// // // //                     alt={item.product_name}
// // // //                     className="w-full h-64 object-cover rounded-t-2xl"
// // // //                   />
// // // //                   <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// // // //                     {item.category}
// // // //                   </div>
// // // //                   <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// // // //                     {item.status}
// // // //                   </div>
// // // //                 </div>
// // // //                 <div className="p-5">
// // // //                   <h3 className="text-xl font-semibold text-gray-800 mb-2">
// // // //                     {item.product_name}
// // // //                   </h3>
// // // //                   <p
// // // //                     className="text-gray-500 text-sm mb-4 line-clamp-2"
// // // //                     dangerouslySetInnerHTML={{ __html: item.description }}
// // // //                   ></p>

// // // //                   <div className="space-y-2 mb-4">
// // // //                     <div className="flex justify-between items-center">
// // // //                       <span className="text-sm text-gray-600 font-medium">
// // // //                         Estimated Value:
// // // //                       </span>
// // // //                       <span className="text-sm font-semibold text-indigo-600">
// // // //                         ${item.estimate_value}
// // // //                       </span>
// // // //                     </div>
// // // //                     <div className="flex justify-between items-center">
// // // //                       <span className="text-sm text-gray-600 font-medium">
// // // //                         Quantity:
// // // //                       </span>
// // // //                       <span className="text-sm font-semibold text-gray-800">
// // // //                         {item.quantity}
// // // //                       </span>
// // // //                     </div>
// // // //                     <div className="flex justify-between items-center">
// // // //                       <span className="text-sm text-gray-600 font-medium">
// // // //                         Location:
// // // //                       </span>
// // // //                       <span className="text-sm font-semibold text-gray-800">
// // // //                         {item.location}
// // // //                       </span>
// // // //                     </div>
// // // //                     <div className="flex justify-between items-center">
// // // //                       <span className="text-sm text-gray-600 font-medium">
// // // //                         Condition:
// // // //                       </span>
// // // //                       <span className="text-sm font-semibold text-gray-800">
// // // //                         {item.condition}
// // // //                       </span>
// // // //                     </div>
// // // //                     <div className="flex justify-between items-center">
// // // //                       <span className="text-sm text-gray-600 font-medium">
// // // //                         Stored Since:
// // // //                       </span>
// // // //                       <span className="text-sm font-semibold text-gray-800">
// // // //                         {item.stored_since}
// // // //                       </span>
// // // //                     </div>
// // // //                   </div>

// // // //                   <div className="flex flex-wrap gap-2 mb-4">
// // // //                     {item.color.split(",").map((color, index) => (
// // // //                       <span
// // // //                         key={index}
// // // //                         className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
// // // //                       >
// // // //                         {color}
// // // //                       </span>
// // // //                     ))}
// // // //                   </div>

// // // //                   {/* Action Buttons */}
// // // //                   <div className="flex gap-2">
// // // //                     <Button
// // // //                       onClick={() => handleReturnItem(item)}
// // // //                       className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
// // // //                       size="sm"
// // // //                     >
// // // //                       <ArrowLeft className="mr-2 h-4 w-4" /> Return Item
// // // //                     </Button>
// // // //                     <Button
// // // //                       onClick={() => handleSellItem(item)}
// // // //                       className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
// // // //                       size="sm"
// // // //                     >
// // // //                       <DollarSign className="mr-2 h-4 w-4" /> Sell on
// // // //                       Consign.com
// // // //                     </Button>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         ) : (
// // // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // // //             No matching products found.
// // // //           </p>
// // // //         )}

// // // //         {/* Pagination */}
// // // //         {totalPages > 1 && (
// // // //           <div className="mt-10 flex justify-center gap-3">
// // // //             {Array.from({ length: totalPages }, (_, i) => i + 1).map(
// // // //               (number) => (
// // // //                 <Button
// // // //                   key={number}
// // // //                   onClick={() => paginate(number)}
// // // //                   className={
// // // //                     currentPage === number
// // // //                       ? "bg-indigo-600 text-white border-indigo-600 rounded-md shadow-md"
// // // //                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 rounded-md shadow-md"
// // // //                   }
// // // //                   variant="outline"
// // // //                   size="sm"
// // // //                 >
// // // //                   {number}
// // // //                 </Button>
// // // //               )
// // // //             )}
// // // //           </div>
// // // //         )}

// // // //         {/* Calendar Modal for Returns */}
// // // //         <Dialog open={calendarOpen} onOpenChange={setCalendarOpen}>
// // // //           <DialogContent>
// // // //             <DialogHeader>
// // // //               <DialogTitle>
// // // //                 Schedule {selectedItem ? "Item" : "All Items"} Return
// // // //               </DialogTitle>
// // // //             </DialogHeader>
// // // //             <div className="space-y-4">
// // // //               <Calendar
// // // //                 mode="single"
// // // //                 selected={selectedDate}
// // // //                 onSelect={setSelectedDate}
// // // //                 className="rounded-md border"
// // // //                 disabled={(date) =>
// // // //                   date < new Date() ||
// // // //                   holidayDates.some((holiday) => isSameDay(date, holiday))
// // // //                 }
// // // //                 modifiers={{
// // // //                   holiday: (date) =>
// // // //                     holidayDates.some((holiday) => isSameDay(date, holiday)),
// // // //                 }}
// // // //                 modifiersClassNames={{
// // // //                   holiday:
// // // //                     "bg-red-100 text-red-600 hover:bg-red-200 cursor-not-allowed",
// // // //                 }}
// // // //               />
// // // //               <RadioGroup
// // // //                 value={returnType}
// // // //                 onValueChange={(value) => setReturnType(value)}
// // // //                 className="flex gap-4"
// // // //               >
// // // //                 <div className="flex items-center space-x-2">
// // // //                   <RadioGroupItem value="Pick Up" id="pickup" />
// // // //                   <Label htmlFor="pickup">Pickup</Label>
// // // //                 </div>
// // // //                 <div
// // // //                   onClick={() => handleDeliveryItem()}
// // // //                   className="flex items-center space-x-2"
// // // //                 >
// // // //                   <RadioGroupItem value="Drop Off" id="dropoff" />
// // // //                   <Label htmlFor="dropoff">Delivery</Label>
// // // //                 </div>
// // // //               </RadioGroup>
// // // //             </div>
// // // //             <DialogFooter>
// // // //               <Button
// // // //                 onClick={() => setCalendarOpen(false)}
// // // //                 variant="outline"
// // // //                 className="rounded-md shadow-md"
// // // //               >
// // // //                 Cancel
// // // //               </Button>
// // // //               <Button
// // // //                 onClick={handleReturnSubmit}
// // // //                 disabled={!selectedDate}
// // // //                 className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md"
// // // //               >
// // // //                 Schedule Return
// // // //               </Button>
// // // //             </DialogFooter>
// // // //           </DialogContent>
// // // //         </Dialog>

// // // //         {isOpen && (
// // // //           <ItemDeliveryModal
// // // //             data={selectedItem}
// // // //             isOpen={isOpen}
// // // //             setIsOpen={setIsOpen}
// // // //           />
// // // //         )}

// // // //         {/* Consignment Dialog */}
// // // //         <Dialog open={consignDialogOpen} onOpenChange={setConsignDialogOpen}>
// // // //           <DialogContent>
// // // //             <DialogHeader>
// // // //               <DialogTitle>
// // // //                 Consign {selectedItem ? "Item" : "All Items"} on Consign.com
// // // //               </DialogTitle>
// // // //             </DialogHeader>
// // // //             <div className="space-y-4">
// // // //               <RadioGroup
// // // //                 value={consignMethod}
// // // //                 onValueChange={setConsignMethod}
// // // //                 className="space-y-2"
// // // //               >
// // // //                 <div className="flex items-center space-x-2">
// // // //                   <RadioGroupItem value="auction" id="auction" />
// // // //                   <Label htmlFor="auction">Send to Auction</Label>
// // // //                 </div>
// // // //                 <div className="flex items-center space-x-2">
// // // //                   <RadioGroupItem value="price" id="price" />
// // // //                   <Label htmlFor="price">Input Specific Price</Label>
// // // //                 </div>
// // // //               </RadioGroup>
// // // //               {consignMethod === "price" && (
// // // //                 <Input
// // // //                   type="number"
// // // //                   placeholder="Enter price"
// // // //                   value={consignPrice}
// // // //                   onChange={(e) => setConsignPrice(e.target.value)}
// // // //                   className="w-full rounded-md shadow-md"
// // // //                 />
// // // //               )}
// // // //             </div>
// // // //             <DialogFooter>
// // // //               <Button
// // // //                 onClick={() => setConsignDialogOpen(false)}
// // // //                 variant="outline"
// // // //                 className="rounded-md shadow-md"
// // // //               >
// // // //                 Cancel
// // // //               </Button>
// // // //               <Button
// // // //                 onClick={handleConsignSubmit}
// // // //                 disabled={consignMethod === "price" && !consignPrice}
// // // //                 className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md"
// // // //               >
// // // //                 Submit Consignment
// // // //               </Button>
// // // //             </DialogFooter>
// // // //           </DialogContent>
// // // //         </Dialog>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default ItemsPage;
// // // import { Helmet } from "react-helmet-async";
// // // import PageTitle from "@/shared/PageTitle";
// // // import { useState } from "react";
// // // import { Input } from "@/components/ui/input";
// // // import { Button } from "@/components/ui/button";
// // // import { useGetProductsQuery } from "@/services/api/pages/productSlice";
// // // import { Loader2, ArrowLeft, DollarSign, Boxes } from "lucide-react";
// // // import {
// // //   Dialog,
// // //   DialogContent,
// // //   DialogHeader,
// // //   DialogTitle,
// // //   DialogFooter,
// // // } from "@/components/ui/dialog";
// // // import { Calendar } from "@/components/ui/calendar";
// // // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// // // import { Label } from "@/components/ui/label";
// // // import { isSameDay } from "date-fns";
// // // import {
// // //   useReturnAllItemMutation,
// // //   useReturnItemMutation,
// // // } from "@/services/api/pages/dasrboard/returnSlice";
// // // import toast from "react-hot-toast";
// // // import { useGetHolidaysQuery } from "@/services/api/pages/dasrboard/holidaySlice";
// // // import {
// // //   useCreateAllConsignItemsMutation,
// // //   useCreateConsignItemMutation,
// // // } from "@/services/api/pages/dasrboard/consignSlice";
// // // import ItemDeliveryModal from "./ItemDeliveryModal";

// // // const ItemsPage = () => {
// // //   const [searchTerm, setSearchTerm] = useState("");
// // //   const [currentPage, setCurrentPage] = useState(1);
// // //   const [calendarOpen, setCalendarOpen] = useState(false);
// // //   const [consignDialogOpen, setConsignDialogOpen] = useState(false);
// // //   const [selectedDate, setSelectedDate] = useState(null);
// // //   const [selectedItem, setSelectedItem] = useState(null);
// // //   const [returnType, setReturnType] = useState("Pick Up");
// // //   const [consignMethod, setConsignMethod] = useState("auction");
// // //   const [consignPrice, setConsignPrice] = useState("");
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const itemsPerPage = 6;

// // //   const { data, isLoading, isError } = useGetProductsQuery();
// // //   const [makeItemReturn] = useReturnItemMutation();
// // //   const [makeAllItemReturn] = useReturnAllItemMutation();
// // //   const [makeItemConsign] = useCreateConsignItemMutation();
// // //   const [makeAllItemConsign] = useCreateAllConsignItemsMutation();
// // //   const items = data?.data || [];

// // //   const filteredItems = items.filter((item) =>
// // //     item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
// // //   );
// // //   const {
// // //     data: holidays,
// // //     isLoading: holidayLoading,
// // //     isError: holidayError,
// // //   } = useGetHolidaysQuery();

// // //   const holidayDates = holidays?.map((holiday) => new Date(holiday.date));

// // //   const indexOfLastItem = currentPage * itemsPerPage;
// // //   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
// // //   const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
// // //   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

// // //   const paginate = (pageNumber) => setCurrentPage(pageNumber);

// // //   const handleSearch = (e) => {
// // //     setSearchTerm(e.target.value);
// // //     setCurrentPage(1);
// // //   };

// // //   // Handle Return Item
// // //   const handleReturnItem = (item) => {
// // //     setSelectedItem(item);
// // //     setCalendarOpen(true);
// // //   };

// // //   // Handle Return All Items
// // //   const handleReturnAllItems = () => {
// // //     setSelectedItem(null);
// // //     setCalendarOpen(true);
// // //   };

// // //   // Handle Sell on Consign.com
// // //   const handleSellItem = (item) => {
// // //     setSelectedItem(item);
// // //     setConsignDialogOpen(true);
// // //   };

// // //   // Handle Sell All Items
// // //   const handleSellAllItems = () => {
// // //     setSelectedItem(null);
// // //     setConsignDialogOpen(true);
// // //   };

// // //   // Submit Return Request
// // //   const handleReturnSubmit = async () => {
// // //     if (!selectedDate) {
// // //       toast.error("Please select a date");
// // //       return;
// // //     }

// // //     const returnData = {
// // //       items: selectedItem ? selectedItem : null,
// // //       date: selectedDate,
// // //       type: returnType,
// // //       isFullReturn: !selectedItem,
// // //     };

// // //     try {
// // //       const formData = new FormData();
// // //       if (selectedItem) {
// // //         formData.append("product_id", selectedItem.id);
// // //       }
// // //       formData.append("delivery_type", returnData.type);
// // //       const rawDate = new Date(returnData.date);
// // //       const formattedDateTime = rawDate.toISOString().split(".")[0];
// // //       formData.append("delivery_time", formattedDateTime);

// // //       if (selectedItem) {
// // //         const result = await makeItemReturn(formData).unwrap();
// // //         if (result.data) {
// // //           toast.success(`Item added for ${returnType}`);
// // //         }
// // //       } else {
// // //         const result = await makeAllItemReturn(formData).unwrap();
// // //         if (result.message) {
// // //           toast.success(`All Items added for ${returnType}`);
// // //         }
// // //       }

// // //       // Open ItemDeliveryModal for Delivery after API call
// // //       if (returnType === "Delivery") {
// // //         setIsOpen(true);
// // //       } else {
// // //         // Reset state for Pickup
// // //         setCalendarOpen(false);
// // //         setSelectedDate(null);
// // //         setReturnType("Pick Up");
// // //       }
// // //     } catch (error) {
// // //       console.error(`Error scheduling ${returnType.toLowerCase()}:`, error);
// // //       toast.error("Something went wrong");
// // //     }
// // //   };

// // //   // Handle Delivery Modal Confirmation
// // //   const handleDeliveryConfirm = (deliveryDetails) => {
// // //     console.log("Delivery modal confirmed with:", {
// // //       deliveryDetails,
// // //       selectedItem,
// // //       selectedDate,
// // //     });
// // //     // Optionally handle additional delivery details (e.g., update API with address)
// // //     if (deliveryDetails) {
// // //       // Example: Call another API to update delivery details if needed
// // //       // const formData = new FormData();
// // //       // formData.append("product_id", selectedItem?.id || "");
// // //       // Object.keys(deliveryDetails).forEach((key) => formData.append(key, deliveryDetails[key]));
// // //       // await updateDeliveryDetails(formData);
// // //     }
// // //     setIsOpen(false);
// // //     setCalendarOpen(false);
// // //     setSelectedDate(null);
// // //     setReturnType("Pick Up");
// // //   };

// // //   // Submit Consignment Request
// // //   const handleConsignSubmit = async () => {
// // //     const consignData = {
// // //       items: selectedItem ? [selectedItem] : items,
// // //       method: consignMethod,
// // //       price: consignMethod === "price" ? consignPrice : 0,
// // //       isFullConsignment: !selectedItem,
// // //     };
// // //     try {
// // //       const formData = new FormData();
// // //       if (consignData.items.length === 1) {
// // //         formData.append("product_id", consignData.items[0].id);
// // //       }
// // //       formData.append("sell_type", consignData.method);
// // //       formData.append("price", consignData.price);

// // //       if (consignData.items.length === 1) {
// // //         const result = await makeItemConsign(formData).unwrap();
// // //         if (result.data) {
// // //           toast.success("Item added for consignment");
// // //         }
// // //       } else {
// // //         const result = await makeAllItemConsign(formData).unwrap();
// // //         if (result.message) {
// // //           toast.success("All Items added for consignment");
// // //         }
// // //       }

// // //       setConsignDialogOpen(false);
// // //       setConsignMethod("auction");
// // //       setConsignPrice("");
// // //     } catch (error) {
// // //       console.error("Error submitting consignment:", error);
// // //       toast.error("Something went wrong");
// // //     }
// // //   };

// // //   return (
// // //     <div className="min-h-screen">
// // //       <Helmet>
// // //         <title>Storage Room - Inventory</title>
// // //       </Helmet>
// // //       <div className="">
// // //         <PageTitle title="Storage Inventory" />

// // //         {/* Search Input and Sell All/Return All Buttons */}
// // //         <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
// // //           <Input
// // //             type="text"
// // //             placeholder="Search inventory items..."
// // //             value={searchTerm}
// // //             onChange={handleSearch}
// // //             className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// // //           />
// // //           <div className="flex gap-2">
// // //             <Button
// // //               onClick={() => handleReturnAllItems()}
// // //               className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
// // //             >
// // //               <Boxes className="mr-2 h-4 w-4" /> Return All Items
// // //             </Button>
// // //             <Button
// // //               onClick={handleSellAllItems}
// // //               className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
// // //             >
// // //               <DollarSign className="mr-2 h-4 w-4" /> Sell All Items
// // //             </Button>
// // //           </div>
// // //         </div>

// // //         {/* Items Grid */}
// // //         {isLoading || holidayLoading ? (
// // //           <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
// // //             <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
// // //           </div>
// // //         ) : isError || holidayError ? (
// // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // //             Error loading items.
// // //           </p>
// // //         ) : items.length === 0 ? (
// // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // //             No products available.
// // //           </p>
// // //         ) : currentItems.length > 0 ? (
// // //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// // //             {currentItems.map((item) => (
// // //               <div
// // //                 key={item.id}
// // //                 className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
// // //               >
// // //                 <div className="relative">
// // //                   <img
// // //                     src={item.img_url}
// // //                     alt={item.product_name}
// // //                     className="w-full h-64 object-cover rounded-t-2xl"
// // //                   />
// // //                   <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// // //                     {item.category}
// // //                   </div>
// // //                   <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// // //                     {item.status}
// // //                   </div>
// // //                 </div>
// // //                 <div className="p-5">
// // //                   <h3 className="text-xl font-semibold text-gray-800 mb-2">
// // //                     {item.product_name}
// // //                   </h3>
// // //                   <p
// // //                     className="text-gray-500 text-sm mb-4 line-clamp-2"
// // //                     dangerouslySetInnerHTML={{ __html: item.description }}
// // //                   ></p>

// // //                   <div className="space-y-2 mb-4">
// // //                     <div className="flex justify-between items-center">
// // //                       <span className="text-sm text-gray-600 font-medium">
// // //                         Estimated Value:
// // //                       </span>
// // //                       <span className="text-sm font-semibold text-indigo-600">
// // //                         ${item.estimate_value}
// // //                       </span>
// // //                     </div>
// // //                     <div className="flex justify-between items-center">
// // //                       <span className="text-sm text-gray-600 font-medium">
// // //                         Quantity:
// // //                       </span>
// // //                       <span className="text-sm font-semibold text-gray-800">
// // //                         {item.quantity}
// // //                       </span>
// // //                     </div>
// // //                     <div className="flex justify-between items-center">
// // //                       <span className="text-sm text-gray-600 font-medium">
// // //                         Location:
// // //                       </span>
// // //                       <span className="text-sm font-semibold text-gray-800">
// // //                         {item.location}
// // //                       </span>
// // //                     </div>
// // //                     <div className="flex justify-between items-center">
// // //                       <span className="text-sm text-gray-600 font-medium">
// // //                         Condition:
// // //                       </span>
// // //                       <span className="text-sm font-semibold text-gray-800">
// // //                         {item.condition}
// // //                       </span>
// // //                     </div>
// // //                     <div className="flex justify-between items-center">
// // //                       <span className="text-sm text-gray-600 font-medium">
// // //                         Stored Since:
// // //                       </span>
// // //                       <span className="text-sm font-semibold text-gray-800">
// // //                         {item.stored_since}
// // //                       </span>
// // //                     </div>
// // //                   </div>

// // //                   <div className="flex flex-wrap gap-2 mb-4">
// // //                     {item.color.split(",").map((color, index) => (
// // //                       <span
// // //                         key={index}
// // //                         className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
// // //                       >
// // //                         {color}
// // //                       </span>
// // //                     ))}
// // //                   </div>

// // //                   {/* Action Buttons */}
// // //                   <div className="flex gap-2">
// // //                     <Button
// // //                       onClick={() => handleReturnItem(item)}
// // //                       className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
// // //                       size="sm"
// // //                     >
// // //                       <ArrowLeft className="mr-2 h-4 w-4" /> Return Item
// // //                     </Button>
// // //                     <Button
// // //                       onClick={() => handleSellItem(item)}
// // //                       className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
// // //                       size="sm"
// // //                     >
// // //                       <DollarSign className="mr-2 h-4 w-4" /> Sell on
// // //                       Consign.com
// // //                     </Button>
// // //                   </div>
// // //                 </div>
// // //               </div>
// // //             ))}
// // //           </div>
// // //         ) : (
// // //           <p className="text-center col-span-full text-gray-500 text-lg">
// // //             No matching products found.
// // //           </p>
// // //         )}

// // //         {/* Pagination */}
// // //         {totalPages > 1 && (
// // //           <div className="mt-10 flex justify-center gap-3">
// // //             {Array.from({ length: totalPages }, (_, i) => i + 1).map(
// // //               (number) => (
// // //                 <Button
// // //                   key={number}
// // //                   onClick={() => paginate(number)}
// // //                   className={
// // //                     currentPage === number
// // //                       ? "bg-indigo-600 text-white border-indigo-600 rounded-md shadow-md"
// // //                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 rounded-md shadow-md"
// // //                   }
// // //                   variant="outline"
// // //                   size="sm"
// // //                 >
// // //                   {number}
// // //                 </Button>
// // //               )
// // //             )}
// // //           </div>
// // //         )}

// // //         {/* Calendar Modal for Returns */}
// // //         <Dialog open={calendarOpen} onOpenChange={setCalendarOpen}>
// // //           <DialogContent>
// // //             <DialogHeader>
// // //               <DialogTitle>
// // //                 Schedule {selectedItem ? "Item" : "All Items"} Return
// // //               </DialogTitle>
// // //             </DialogHeader>
// // //             <div className="space-y-4">
// // //               <Calendar
// // //                 mode="single"
// // //                 selected={selectedDate}
// // //                 onSelect={setSelectedDate}
// // //                 className="rounded-md border"
// // //                 disabled={(date) =>
// // //                   date < new Date() ||
// // //                   holidayDates.some((holiday) => isSameDay(date, holiday))
// // //                 }
// // //                 modifiers={{
// // //                   holiday: (date) =>
// // //                     holidayDates.some((holiday) => isSameDay(date, holiday)),
// // //                 }}
// // //                 modifiersClassNames={{
// // //                   holiday:
// // //                     "bg-red-100 text-red-600 hover:bg-red-200 cursor-not-allowed",
// // //                 }}
// // //               />
// // //               <RadioGroup
// // //                 value={returnType}
// // //                 onValueChange={(value) => setReturnType(value)}
// // //                 className="flex gap-4"
// // //               >
// // //                 <div className="flex items-center space-x-2">
// // //                   <RadioGroupItem value="Pick Up" id="pickup" />
// // //                   <Label htmlFor="pickup">Pickup</Label>
// // //                 </div>
// // //                 <div className="flex items-center space-x-2">
// // //                   <RadioGroupItem value="Delivery" id="delivery" />
// // //                   <Label htmlFor="delivery">Delivery</Label>
// // //                 </div>
// // //               </RadioGroup>
// // //             </div>
// // //             <DialogFooter>
// // //               <Button
// // //                 onClick={() => {
// // //                   setCalendarOpen(false);
// // //                   setSelectedDate(null);
// // //                   setReturnType("Pick Up");
// // //                 }}
// // //                 variant="outline"
// // //                 className="rounded-md shadow-md"
// // //               >
// // //                 Cancel
// // //               </Button>
// // //               <Button
// // //                 onClick={handleReturnSubmit}
// // //                 disabled={!selectedDate}
// // //                 className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md"
// // //               >
// // //                 Schedule Return
// // //               </Button>
// // //             </DialogFooter>
// // //           </DialogContent>
// // //         </Dialog>

// // //         {/* Delivery Modal */}
// // //         {isOpen && (
// // //           <ItemDeliveryModal
// // //             data={selectedItem}
// // //             isOpen={isOpen}
// // //             setIsOpen={setIsOpen}
// // //             onConfirm={handleDeliveryConfirm}
// // //             isFullReturn={!selectedItem}
// // //           />
// // //         )}

// // //         {/* Consignment Dialog */}
// // //         <Dialog open={consignDialogOpen} onOpenChange={setConsignDialogOpen}>
// // //           <DialogContent>
// // //             <DialogHeader>
// // //               <DialogTitle>
// // //                 Consign {selectedItem ? "Item" : "All Items"} on Consign.com
// // //               </DialogTitle>
// // //             </DialogHeader>
// // //             <div className="space-y-4">
// // //               <RadioGroup
// // //                 value={consignMethod}
// // //                 onValueChange={setConsignMethod}
// // //                 className="space-y-2"
// // //               >
// // //                 <div className="flex items-center space-x-2">
// // //                   <RadioGroupItem value="auction" id="auction" />
// // //                   <Label htmlFor="auction">Send to Auction</Label>
// // //                 </div>
// // //                 <div className="flex items-center space-x-2">
// // //                   <RadioGroupItem value="price" id="price" />
// // //                   <Label htmlFor="price">Input Specific Price</Label>
// // //                 </div>
// // //               </RadioGroup>
// // //               {consignMethod === "price" && (
// // //                 <Input
// // //                   type="number"
// // //                   placeholder="Enter price"
// // //                   value={consignPrice}
// // //                   onChange={(e) => setConsignPrice(e.target.value)}
// // //                   className="w-full rounded-md shadow-md"
// // //                 />
// // //               )}
// // //             </div>
// // //             <DialogFooter>
// // //               <Button
// // //                 onClick={() => setConsignDialogOpen(false)}
// // //                 variant="outline"
// // //                 className="rounded-md shadow-md"
// // //               >
// // //                 Cancel
// // //               </Button>
// // //               <Button
// // //                 onClick={handleConsignSubmit}
// // //                 disabled={consignMethod === "price" && !consignPrice}
// // //                 className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md"
// // //               >
// // //                 Submit Consignment
// // //               </Button>
// // //             </DialogFooter>
// // //           </DialogContent>
// // //         </Dialog>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default ItemsPage;
// // import { Helmet } from "react-helmet-async";
// // import PageTitle from "@/shared/PageTitle";
// // import { useState } from "react";
// // import { Input } from "@/components/ui/input";
// // import { Button } from "@/components/ui/button";
// // import { useGetProductsQuery } from "@/services/api/pages/productSlice";
// // import { Loader2, ArrowLeft, DollarSign, Boxes } from "lucide-react";
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogHeader,
// //   DialogTitle,
// //   DialogFooter,
// // } from "@/components/ui/dialog";
// // import { Calendar } from "@/components/ui/calendar";
// // import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// // import { Label } from "@/components/ui/label";
// // import { isSameDay } from "date-fns";
// // import {
// //   useReturnAllItemMutation,
// //   useReturnItemMutation,
// // } from "@/services/api/pages/dasrboard/returnSlice";
// // import toast from "react-hot-toast";
// // import { useGetHolidaysQuery } from "@/services/api/pages/dasrboard/holidaySlice";
// // import {
// //   useCreateAllConsignItemsMutation,
// //   useCreateConsignItemMutation,
// // } from "@/services/api/pages/dasrboard/consignSlice";
// // import ItemDeliveryModal from "./ItemDeliveryModal";

// // const ItemsPage = () => {
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const [calendarOpen, setCalendarOpen] = useState(false);
// //   const [consignDialogOpen, setConsignDialogOpen] = useState(false);
// //   const [selectedDate, setSelectedDate] = useState(null);
// //   const [selectedItem, setSelectedItem] = useState(null);
// //   const [returnType, setReturnType] = useState("Pick Up");
// //   const [consignMethod, setConsignMethod] = useState("auction");
// //   const [consignPrice, setConsignPrice] = useState("");
// //   const [isOpen, setIsOpen] = useState(false);
// //   const itemsPerPage = 6;

// //   const { data, isLoading, isError } = useGetProductsQuery();
// //   const [makeItemReturn] = useReturnItemMutation();
// //   const [makeAllItemReturn] = useReturnAllItemMutation();
// //   const [makeItemConsign] = useCreateConsignItemMutation();
// //   const [makeAllItemConsign] = useCreateAllConsignItemsMutation();
// //   const items = data?.data || [];

// //   const filteredItems = items.filter((item) =>
// //     item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
// //   );
// //   const {
// //     data: holidays,
// //     isLoading: holidayLoading,
// //     isError: holidayError,
// //   } = useGetHolidaysQuery();

// //   const holidayDates = holidays?.map((holiday) => new Date(holiday.date));

// //   const indexOfLastItem = currentPage * itemsPerPage;
// //   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
// //   const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
// //   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

// //   const paginate = (pageNumber) => setCurrentPage(pageNumber);

// //   const handleSearch = (e) => {
// //     setSearchTerm(e.target.value);
// //     setCurrentPage(1);
// //   };

// //   // Handle Return Item
// //   const handleReturnItem = (item) => {
// //     setSelectedItem(item);
// //     setCalendarOpen(true);
// //   };

// //   // Handle Return All Items
// //   const handleReturnAllItems = () => {
// //     setSelectedItem(null);
// //     setCalendarOpen(true);
// //   };

// //   // Handle Sell on Consign.com
// //   const handleSellItem = (item) => {
// //     setSelectedItem(item);
// //     setConsignDialogOpen(true);
// //   };

// //   // Handle Sell All Items
// //   const handleSellAllItems = () => {
// //     setSelectedItem(null);
// //     setConsignDialogOpen(true);
// //   };

// //   // Submit Return Request
// //   const handleReturnSubmit = async () => {
// //     if (!selectedDate) {
// //       toast.error("Please select a date");
// //       return;
// //     }

// //     if (returnType === "Delivery") {
// //       setCalendarOpen(false);
// //       setIsOpen(true); // Open modal for Delivery
// //       return;
// //     }

// //     // Handle Pickup
// //     const returnData = {
// //       items: selectedItem ? selectedItem : null,
// //       date: selectedDate,
// //       type: returnType,
// //       isFullReturn: !selectedItem,
// //     };

// //     try {
// //       const formData = new FormData();
// //       if (selectedItem) {
// //         formData.append("product_id", selectedItem.id);
// //       }
// //       formData.append("delivery_type", returnData.type);
// //       const rawDate = new Date(returnData.date);
// //       const formattedDateTime = rawDate.toISOString().split(".")[0];
// //       formData.append("delivery_time", formattedDateTime);

// //       if (selectedItem) {
// //         const result = await makeItemReturn(formData).unwrap();
// //         if (result.data) {
// //           toast.success("Item added for Pickup");
// //         }
// //       } else {
// //         const result = await makeAllItemReturn(formData).unwrap();
// //         if (result.message) {
// //           toast.success("All Items added for Pickup");
// //         }
// //       }

// //       setCalendarOpen(false);
// //       setSelectedDate(null);
// //       setReturnType("Pick Up");
// //     } catch (error) {
// //       console.error("Error scheduling pickup:", error);
// //       toast.error("Something went wrong");
// //     }
// //   };

// //   // Handle Delivery Modal Confirmation
// //   const handleDeliveryConfirm = async (deliveryDetails) => {
// //     console.log("Delivery modal confirmed with:", {
// //       deliveryDetails,
// //       selectedItem,
// //       selectedDate,
// //     });

// //     try {
// //       const formData = new FormData();
// //       if (selectedItem) {
// //         formData.append("product_id", selectedItem.id);
// //       }
// //       formData.append("delivery_type", "Delivery");
// //       const rawDate = new Date(selectedDate);
// //       const formattedDateTime = rawDate.toISOString().split(".")[0];
// //       formData.append("delivery_time", formattedDateTime);
// //       // Add modal data
// //       formData.append("currency", deliveryDetails.currency);
// //       formData.append("amount", deliveryDetails.amount);
// //       formData.append("delivery_date", deliveryDetails.delivery_date);

// //       if (selectedItem) {
// //         const result = await makeItemReturn(formData).unwrap();
// //         if (result.data) {
// //           toast.success("Item added for Delivery");
// //         }
// //       } else {
// //         const result = await makeAllItemReturn(formData).unwrap();
// //         if (result.message) {
// //           toast.success("All Items added for Delivery");
// //         }
// //       }

// //       setIsOpen(false);
// //       setSelectedDate(null);
// //       setReturnType("Pick Up");
// //     } catch (error) {
// //       console.error("Error scheduling delivery:", error);
// //       toast.error("Something went wrong");
// //     }
// //   };

// //   // Submit Consignment Request
// //   const handleConsignSubmit = async () => {
// //     const consignData = {
// //       items: selectedItem ? [selectedItem] : items,
// //       method: consignMethod,
// //       price: consignMethod === "price" ? consignPrice : 0,
// //       isFullConsignment: !selectedItem,
// //     };
// //     try {
// //       const formData = new FormData();
// //       if (consignData.items.length === 1) {
// //         formData.append("product_id", consignData.items[0].id);
// //       }
// //       formData.append("sell_type", consignData.method);
// //       formData.append("price", consignData.price);

// //       if (consignData.items.length === 1) {
// //         const result = await makeItemConsign(formData).unwrap();
// //         if (result.data) {
// //           toast.success("Item added for consignment");
// //         }
// //       } else {
// //         const result = await makeAllItemConsign(formData).unwrap();
// //         if (result.message) {
// //           toast.success("All Items added for consignment");
// //         }
// //       }

// //       setConsignDialogOpen(false);
// //       setConsignMethod("auction");
// //       setConsignPrice("");
// //     } catch (error) {
// //       console.error("Error submitting consignment:", error);
// //       toast.error("Something went wrong");
// //     }
// //   };

// //   return (
// //     <div className="min-h-screen">
// //       <Helmet>
// //         <title>Storage Room - Inventory</title>
// //       </Helmet>
// //       <div className="">
// //         <PageTitle title="Storage Inventory" />

// //         {/* Search Input and Sell All/Return All Buttons */}
// //         <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
// //           <Input
// //             type="text"
// //             placeholder="Search inventory items..."
// //             value={searchTerm}
// //             onChange={handleSearch}
// //             className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// //           />
// //           <div className="flex gap-2">
// //             <Button
// //               onClick={() => handleReturnAllItems()}
// //               className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
// //             >
// //               <Boxes className="mr-2 h-4 w-4" /> Return All Items
// //             </Button>
// //             <Button
// //               onClick={handleSellAllItems}
// //               className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
// //             >
// //               <DollarSign className="mr-2 h-4 w-4" /> Sell All Items
// //             </Button>
// //           </div>
// //         </div>

// //         {/* Items Grid */}
// //         {isLoading || holidayLoading ? (
// //           <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
// //             <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
// //           </div>
// //         ) : isError || holidayError ? (
// //           <p className="text-center col-span-full text-gray-500 text-lg">
// //             Error loading items.
// //           </p>
// //         ) : items.length === 0 ? (
// //           <p className="text-center col-span-full text-gray-500 text-lg">
// //             No products available.
// //           </p>
// //         ) : currentItems.length > 0 ? (
// //           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //             {currentItems.map((item) => (
// //               <div
// //                 key={item.id}
// //                 className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
// //               >
// //                 <div className="relative">
// //                   <img
// //                     src={item.img_url}
// //                     alt={item.product_name}
// //                     className="w-full h-64 object-cover rounded-t-2xl"
// //                   />
// //                   <div className="absolute top-3 left-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// //                     {item.category}
// //                   </div>
// //                   <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
// //                     {item.status}
// //                   </div>
// //                 </div>
// //                 <div className="p-5">
// //                   <h3 className="text-xl font-semibold text-gray-800 mb-2">
// //                     {item.product_name}
// //                   </h3>
// //                   <p
// //                     className="text-gray-500 text-sm mb-4 line-clamp-2"
// //                     dangerouslySetInnerHTML={{ __html: item.description }}
// //                   ></p>

// //                   <div className="space-y-2 mb-4">
// //                     <div className="flex justify-between items-center">
// //                       <span className="text-sm text-gray-600 font-medium">
// //                         Estimated Value:
// //                       </span>
// //                       <span className="text-sm font-semibold text-indigo-600">
// //                         ${item.estimate_value}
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
// //                         {item.stored_since}
// //                       </span>
// //                     </div>
// //                   </div>

// //                   <div className="flex flex-wrap gap-2 mb-4">
// //                     {item.color.split(",").map((color, index) => (
// //                       <span
// //                         key={index}
// //                         className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
// //                       >
// //                         {color}
// //                       </span>
// //                     ))}
// //                   </div>

// //                   {/* Action Buttons */}
// //                   <div className="flex gap-2">
// //                     <Button
// //                       onClick={() => handleReturnItem(item)}
// //                       className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
// //                       size="sm"
// //                     >
// //                       <ArrowLeft className="mr-2 h-4 w-4" /> Return Item
// //                     </Button>
// //                     <Button
// //                       onClick={() => handleSellItem(item)}
// //                       className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
// //                       size="sm"
// //                     >
// //                       <DollarSign className="mr-2 h-4 w-4" /> Sell on
// //                       Consign.com
// //                     </Button>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         ) : (
// //           <p className="text-center col-span-full text-gray-500 text-lg">
// //             No matching products found.
// //           </p>
// //         )}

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
// //                       ? "bg-indigo-600 text-white border-indigo-600 rounded-md shadow-md"
// //                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 rounded-md shadow-md"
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

// //         {/* Calendar Modal for Returns */}
// //         <Dialog open={calendarOpen} onOpenChange={setCalendarOpen}>
// //           <DialogContent>
// //             <DialogHeader>
// //               <DialogTitle>
// //                 Schedule {selectedItem ? "Item" : "All Items"} Return
// //               </DialogTitle>
// //             </DialogHeader>
// //             <div className="space-y-4">
// //               <Calendar
// //                 mode="single"
// //                 selected={selectedDate}
// //                 onSelect={setSelectedDate}
// //                 className="rounded-md border"
// //                 disabled={(date) =>
// //                   date < new Date() ||
// //                   holidayDates.some((holiday) => isSameDay(date, holiday))
// //                 }
// //                 modifiers={{
// //                   holiday: (date) =>
// //                     holidayDates.some((holiday) => isSameDay(date, holiday)),
// //                 }}
// //                 modifiersClassNames={{
// //                   holiday:
// //                     "bg-red-100 text-red-600 hover:bg-red-200 cursor-not-allowed",
// //                 }}
// //               />
// //               <RadioGroup
// //                 value={returnType}
// //                 onValueChange={(value) => setReturnType(value)}
// //                 className="flex gap-4"
// //               >
// //                 <div className="flex items-center space-x-2">
// //                   <RadioGroupItem value="Pick Up" id="pickup" />
// //                   <Label htmlFor="pickup">Pickup</Label>
// //                 </div>
// //                 <div className="flex items-center space-x-2">
// //                   <RadioGroupItem value="Delivery" id="delivery" />
// //                   <Label htmlFor="delivery">Delivery</Label>
// //                 </div>
// //               </RadioGroup>
// //             </div>
// //             <DialogFooter>
// //               <Button
// //                 onClick={() => {
// //                   setCalendarOpen(false);
// //                   setSelectedDate(null);
// //                   setReturnType("Pick Up");
// //                 }}
// //                 variant="outline"
// //                 className="rounded-md shadow-md"
// //               >
// //                 Cancel
// //               </Button>
// //               <Button
// //                 onClick={handleReturnSubmit}
// //                 disabled={!selectedDate}
// //                 className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md"
// //               >
// //                 Schedule Return
// //               </Button>
// //             </DialogFooter>
// //           </DialogContent>
// //         </Dialog>

// //         {/* Delivery Modal */}
// //         {isOpen && (
// //           <ItemDeliveryModal
// //             data={selectedItem}
// //             isOpen={isOpen}
// //             setIsOpen={setIsOpen}
// //             onConfirm={handleDeliveryConfirm}
// //             isFullReturn={!selectedItem}
// //             selectedDate={selectedDate}
// //           />
// //         )}

// //         {/* Consignment Dialog */}
// //         <Dialog open={consignDialogOpen} onOpenChange={setConsignDialogOpen}>
// //           <DialogContent>
// //             <DialogHeader>
// //               <DialogTitle>
// //                 Consign {selectedItem ? "Item" : "All Items"} on Consign.com
// //               </DialogTitle>
// //             </DialogHeader>
// //             <div className="space-y-4">
// //               <RadioGroup
// //                 value={consignMethod}
// //                 onValueChange={setConsignMethod}
// //                 className="space-y-2"
// //               >
// //                 <div className="flex items-center space-x-2">
// //                   <RadioGroupItem value="auction" id="auction" />
// //                   <Label htmlFor="auction">Send to Auction</Label>
// //                 </div>
// //                 <div className="flex items-center space-x-2">
// //                   <RadioGroupItem value="price" id="price" />
// //                   <Label htmlFor="price">Input Specific Price</Label>
// //                 </div>
// //               </RadioGroup>
// //               {consignMethod === "price" && (
// //                 <Input
// //                   type="number"
// //                   placeholder="Enter price"
// //                   value={consignPrice}
// //                   onChange={(e) => setConsignPrice(e.target.value)}
// //                   className="w-full rounded-md shadow-md"
// //                 />
// //               )}
// //             </div>
// //             <DialogFooter>
// //               <Button
// //                 onClick={() => setConsignDialogOpen(false)}
// //                 variant="outline"
// //                 className="rounded-md shadow-md"
// //               >
// //                 Cancel
// //               </Button>
// //               <Button
// //                 onClick={handleConsignSubmit}
// //                 disabled={consignMethod === "price" && !consignPrice}
// //                 className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md"
// //               >
// //                 Submit Consignment
// //               </Button>
// //             </DialogFooter>
// //           </DialogContent>
// //         </Dialog>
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
// import { Loader2, ArrowLeft, DollarSign, Boxes } from "lucide-react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";
// import { Calendar } from "@/components/ui/calendar";
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
// import { Label } from "@/components/ui/label";
// import { isSameDay } from "date-fns";
// import {
//   useReturnAllItemMutation,
//   useReturnItemMutation,
// } from "@/services/api/pages/dasrboard/returnSlice";
// import toast from "react-hot-toast";
// import { useGetHolidaysQuery } from "@/services/api/pages/dasrboard/holidaySlice";
// import {
//   useCreateAllConsignItemsMutation,
//   useCreateConsignItemMutation,
// } from "@/services/api/pages/dasrboard/consignSlice";
// import ItemDeliveryModal from "./ItemDeliveryModal";

// const ItemsPage = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [calendarOpen, setCalendarOpen] = useState(false);
//   const [consignDialogOpen, setConsignDialogOpen] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(null);
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [returnType, setReturnType] = useState("Pick Up");
//   const [consignMethod, setConsignMethod] = useState("auction");
//   const [consignPrice, setConsignPrice] = useState("");
//   const [isOpen, setIsOpen] = useState(false);
//   const itemsPerPage = 6;

//   const { data, isLoading, isError } = useGetProductsQuery();
//   const [makeItemReturn] = useReturnItemMutation();
//   const [makeAllItemReturn] = useReturnAllItemMutation();
//   const [makeItemConsign] = useCreateConsignItemMutation();
//   const [makeAllItemConsign] = useCreateAllConsignItemsMutation();
//   const items = data?.data || [];

//   const filteredItems = items.filter((item) =>
//     item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
//   );
//   const {
//     data: holidays,
//     isLoading: holidayLoading,
//     isError: holidayError,
//   } = useGetHolidaysQuery();

//   const holidayDates = holidays?.map((holiday) => new Date(holiday.date));

//   const indexOfLastItem = currentPage * itemsPerPage;
//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;
//   const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
//   const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//     setCurrentPage(1);
//   };

//   // Handle Return Item
//   const handleReturnItem = (item) => {
//     setSelectedItem(item);
//     setCalendarOpen(true);
//   };

//   // Handle Return All Items
//   const handleReturnAllItems = () => {
//     setSelectedItem(null);
//     setCalendarOpen(true);
//   };

//   // Handle Sell on Consign.com
//   const handleSellItem = (item) => {
//     setSelectedItem(item);
//     setConsignDialogOpen(true);
//   };

//   // Handle Sell All Items
//   const handleSellAllItems = () => {
//     setSelectedItem(null);
//     setConsignDialogOpen(true);
//   };

//   // Submit Return Request
//   const handleReturnSubmit = async () => {
//     if (!selectedDate) {
//       toast.error("Please select a date");
//       return;
//     }

//     const returnData = {
//       items: selectedItem ? selectedItem : null,
//       date: selectedDate,
//       type: returnType,
//       isFullReturn: !selectedItem,
//     };

//     try {
//       const formData = new FormData();
//       if (selectedItem) {
//         formData.append("product_id", selectedItem.id);
//       }
//       formData.append("delivery_type", returnData.type);
//       const rawDate = new Date(returnData.date);
//       const formattedDateTime = rawDate.toISOString().split(".")[0];
//       formData.append("delivery_time", formattedDateTime);

//       if (selectedItem) {
//         const result = await makeItemReturn(formData).unwrap();
//         if (result.data) {
//           toast.success(`Item added for ${returnType}`);
//         }
//       } else {
//         const result = await makeAllItemReturn(formData).unwrap();
//         if (result.message) {
//           toast.success(`All Items added for ${returnType}`);
//         }
//       }

//       // Open ItemDeliveryModal for Delivery after API call
//       if (returnType === "Delivery") {
//         setIsOpen(true);
//       } else {
//         // Reset state for Pickup
//         setCalendarOpen(false);
//         setSelectedDate(null);
//         setReturnType("Pick Up");
//       }
//     } catch (error) {
//       console.error(`Error scheduling ${returnType.toLowerCase()}:`, error);
//       toast.error("Something went wrong");
//     }
//   };

//   // Handle Delivery Modal Confirmation
//   const handleDeliveryConfirm = async (deliveryDetails) => {
//     console.log("Delivery modal confirmed with:", {
//       deliveryDetails,
//       selectedItem,
//       selectedDate,
//     });

//     try {
//       // Example follow-up API call for additional delivery details
//       const formData = new FormData();
//       if (selectedItem) {
//         formData.append("product_id", selectedItem.id);
//       }
//       formData.append("currency", deliveryDetails.currency);
//       formData.append("amount", deliveryDetails.amount);
//       formData.append("delivery_date", deliveryDetails.delivery_date);

//       // TODO: Replace with actual API call if available
//       // const result = await updateDeliveryDetails(formData).unwrap();
//       // if (result.success) {
//       //   toast.success("Delivery details updated");
//       // }

//       toast.success("Delivery details submitted");
//       setIsOpen(false);
//       setSelectedDate(null);
//       setReturnType("Pick Up");
//     } catch (error) {
//       console.error("Error submitting delivery details:", error);
//       toast.error("Failed to submit delivery details");
//     }
//   };

//   // Submit Consignment Request
//   const handleConsignSubmit = async () => {
//     const consignData = {
//       items: selectedItem ? [selectedItem] : items,
//       method: consignMethod,
//       price: consignMethod === "price" ? consignPrice : 0,
//       isFullConsignment: !selectedItem,
//     };
//     try {
//       const formData = new FormData();
//       if (consignData.items.length === 1) {
//         formData.append("product_id", consignData.items[0].id);
//       }
//       formData.append("sell_type", consignData.method);
//       formData.append("price", consignData.price);

//       if (consignData.items.length === 1) {
//         const result = await makeItemConsign(formData).unwrap();
//         if (result.data) {
//           toast.success("Item added for consignment");
//         }
//       } else {
//         const result = await makeAllItemConsign(formData).unwrap();
//         if (result.message) {
//           toast.success("All Items added for consignment");
//         }
//       }

//       setConsignDialogOpen(false);
//       setConsignMethod("auction");
//       setConsignPrice("");
//     } catch (error) {
//       console.error("Error submitting consignment:", error);
//       toast.error("Something went wrong");
//     }
//   };

//   return (
//     <div className="min-h-screen">
//       <Helmet>
//         <title>Storage Room - Inventory</title>
//       </Helmet>
//       <div className="">
//         <PageTitle title="Storage Inventory" />

//         {/* Search Input and Sell All/Return All Buttons */}
//         <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
//           <Input
//             type="text"
//             placeholder="Search inventory items..."
//             value={searchTerm}
//             onChange={handleSearch}
//             className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
//           />
//           <div className="flex gap-2">
//             <Button
//               onClick={() => handleReturnAllItems()}
//               className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
//             >
//               <Boxes className="mr-2 h-4 w-4" /> Return All Items
//             </Button>
//             <Button
//               onClick={handleSellAllItems}
//               className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
//             >
//               <DollarSign className="mr-2 h-4 w-4" /> Sell All Items
//             </Button>
//           </div>
//         </div>

//         {/* Items Grid */}
//         {isLoading || holidayLoading ? (
//           <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
//             <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
//           </div>
//         ) : isError || holidayError ? (
//           <p className="text-center col-span-full text-gray-500 text-lg">
//             Error loading items.
//           </p>
//         ) : items.length === 0 ? (
//           <p className="text-center col-span-full text-gray-500 text-lg">
//             No products available.
//           </p>
//         ) : currentItems.length > 0 ? (
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//             {currentItems.map((item) => (
//               <div
//                 key={item.id}
//                 className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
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
//                   <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
//                     {item.status}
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

//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {item.color.split(",").map((color, index) => (
//                       <span
//                         key={index}
//                         className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
//                       >
//                         {color}
//                       </span>
//                     ))}
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="flex gap-2">
//                     <Button
//                       onClick={() => handleReturnItem(item)}
//                       className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
//                       size="sm"
//                     >
//                       <ArrowLeft className="mr-2 h-4 w-4" /> Return Item
//                     </Button>
//                     <Button
//                       onClick={() => handleSellItem(item)}
//                       className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
//                       size="sm"
//                     >
//                       <DollarSign className="mr-2 h-4 w-4" /> Sell on
//                       Consign.com
//                     </Button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <p className="text-center col-span-full text-gray-500 text-lg">
//             No matching products found.
//           </p>
//         )}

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
//                       ? "bg-indigo-600 text-white border-indigo-600 rounded-md shadow-md"
//                       : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 rounded-md shadow-md"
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

//         {/* Calendar Modal for Returns */}
//         <Dialog open={calendarOpen} onOpenChange={setCalendarOpen}>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>
//                 Schedule {selectedItem ? "Item" : "All Items"} Return
//               </DialogTitle>
//             </DialogHeader>
//             <div className="space-y-4">
//               <Calendar
//                 mode="single"
//                 selected={selectedDate}
//                 onSelect={setSelectedDate}
//                 className="rounded-md border"
//                 disabled={(date) =>
//                   date < new Date() ||
//                   holidayDates.some((holiday) => isSameDay(date, holiday))
//                 }
//                 modifiers={{
//                   holiday: (date) =>
//                     holidayDates.some((holiday) => isSameDay(date, holiday)),
//                 }}
//                 modifiersClassNames={{
//                   holiday:
//                     "bg-red-100 text-red-600 hover:bg-red-200 cursor-not-allowed",
//                 }}
//               />
//               <RadioGroup
//                 value={returnType}
//                 onValueChange={(value) => setReturnType(value)}
//                 className="flex gap-4"
//               >
//                 <div className="flex items-center space-x-2">
//                   <RadioGroupItem value="Pick Up" id="pickup" />
//                   <Label htmlFor="pickup">Pickup</Label>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <RadioGroupItem value="Delivery" id="delivery" />
//                   <Label htmlFor="delivery">Delivery</Label>
//                 </div>
//               </RadioGroup>
//             </div>
//             <DialogFooter>
//               <Button
//                 onClick={() => {
//                   setCalendarOpen(false);
//                   setSelectedDate(null);
//                   setReturnType("Pick Up");
//                 }}
//                 variant="outline"
//                 className="rounded-md shadow-md"
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={handleReturnSubmit}
//                 disabled={!selectedDate}
//                 className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md"
//               >
//                 Schedule Return
//               </Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>

//         {/* Delivery Modal */}
//         {isOpen && (
//           <ItemDeliveryModal
//             data={selectedItem}
//             isOpen={isOpen}
//             setIsOpen={setIsOpen}
//             onConfirm={handleDeliveryConfirm}
//             isFullReturn={!selectedItem}
//             selectedDate={selectedDate}
//           />
//         )}

//         {/* Consignment Dialog */}
//         <Dialog open={consignDialogOpen} onOpenChange={setConsignDialogOpen}>
//           <DialogContent>
//             <DialogHeader>
//               <DialogTitle>
//                 Consign {selectedItem ? "Item" : "All Items"} on Consign.com
//               </DialogTitle>
//             </DialogHeader>
//             <div className="space-y-4">
//               <RadioGroup
//                 value={consignMethod}
//                 onValueChange={setConsignMethod}
//                 className="space-y-2"
//               >
//                 <div className="flex items-center space-x-2">
//                   <RadioGroupItem value="auction" id="auction" />
//                   <Label htmlFor="auction">Send to Auction</Label>
//                 </div>
//                 <div className="flex items-center space-x-2">
//                   <RadioGroupItem value="price" id="price" />
//                   <Label htmlFor="price">Input Specific Price</Label>
//                 </div>
//               </RadioGroup>
//               {consignMethod === "price" && (
//                 <Input
//                   type="number"
//                   placeholder="Enter price"
//                   value={consignPrice}
//                   onChange={(e) => setConsignPrice(e.target.value)}
//                   className="w-full rounded-md shadow-md"
//                 />
//               )}
//             </div>
//             <DialogFooter>
//               <Button
//                 onClick={() => setConsignDialogOpen(false)}
//                 variant="outline"
//                 className="rounded-md shadow-md"
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={handleConsignSubmit}
//                 disabled={consignMethod === "price" && !consignPrice}
//                 className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md"
//               >
//                 Submit Consignment
//               </Button>
//             </DialogFooter>
//           </DialogContent>
//         </Dialog>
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
import { Loader2, ArrowLeft, DollarSign, Boxes } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { isSameDay } from "date-fns";
import {
  useReturnAllItemMutation,
  useReturnItemMutation,
} from "@/services/api/pages/dasrboard/returnSlice";
import toast from "react-hot-toast";
import { useGetHolidaysQuery } from "@/services/api/pages/dasrboard/holidaySlice";
import {
  useCreateAllConsignItemsMutation,
  useCreateConsignItemMutation,
} from "@/services/api/pages/dasrboard/consignSlice";
import ItemDeliveryModal from "./ItemDeliveryModal";

const ItemsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [consignDialogOpen, setConsignDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [returnType, setReturnType] = useState("Pick Up");
  const [consignMethod, setConsignMethod] = useState("auction");
  const [consignPrice, setConsignPrice] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const itemsPerPage = 6;

  const { data, isLoading, isError } = useGetProductsQuery();
  const [makeItemReturn] = useReturnItemMutation();
  const [makeAllItemReturn] = useReturnAllItemMutation();
  const [makeItemConsign] = useCreateConsignItemMutation();
  const [makeAllItemConsign] = useCreateAllConsignItemsMutation();
  const items = data?.data || [];

  const filteredItems = items.filter((item) =>
    item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const {
    data: holidays,
    isLoading: holidayLoading,
    isError: holidayError,
  } = useGetHolidaysQuery();

  const holidayDates = holidays?.map((holiday) => new Date(holiday.date));

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Handle Return Item
  const handleReturnItem = (item) => {
    setSelectedItem(item);
    setCalendarOpen(true);
  };

  // Handle Return All Items
  const handleReturnAllItems = () => {
    setSelectedItem(null);
    setCalendarOpen(true);
  };

  // Handle Sell on Consign.com
  const handleSellItem = (item) => {
    setSelectedItem(item);
    setConsignDialogOpen(true);
  };

  // Handle Sell All Items
  const handleSellAllItems = () => {
    setSelectedItem(null);
    setConsignDialogOpen(true);
  };

  // Submit Return Request
  const handleReturnSubmit = async () => {
    if (!selectedDate) {
      toast.error("Please select a date");
      return;
    }

    const returnData = {
      items: selectedItem ? selectedItem : null,
      date: selectedDate,
      type: returnType,
      isFullReturn: !selectedItem,
    };

    try {
      const formData = new FormData();
      if (selectedItem) {
        formData.append("product_id", selectedItem.id);
      }
      formData.append("delivery_type", returnData.type);
      const rawDate = new Date(returnData.date);
      const formattedDateTime = rawDate.toISOString().split(".")[0];
      formData.append("delivery_time", formattedDateTime);

      if (selectedItem) {
        const result = await makeItemReturn(formData).unwrap();
        if (result.data) {
          toast.success(`Item added for ${returnType}`);
        }
      } else {
        const result = await makeAllItemReturn(formData).unwrap();
        if (result.message) {
          toast.success(`All Items added for ${returnType}`);
        }
      }

      // Open ItemDeliveryModal for Delivery after API call
      if (returnType === "Delivery") {
        setIsOpen(true);
      } else {
        // Reset state for Pickup
        setCalendarOpen(false);
        setSelectedDate(null);
        setReturnType("Pick Up");
      }
    } catch (error) {
      console.error(`Error scheduling ${returnType.toLowerCase()}:`, error);
      toast.error("Something went wrong");
    }
  };

  // Handle Delivery Modal Confirmation
  const handleDeliveryConfirm = (deliveryDetails) => {
    console.log("Delivery modal confirmed with:", {
      deliveryDetails,
      selectedItem,
      selectedDate,
    });
    setIsOpen(false);
    setSelectedDate(null);
    setReturnType("Pick Up");
  };

  // Submit Consignment Request
  const handleConsignSubmit = async () => {
    const consignData = {
      items: selectedItem ? [selectedItem] : items,
      method: consignMethod,
      price: consignMethod === "price" ? consignPrice : 0,
      isFullConsignment: !selectedItem,
    };
    try {
      const formData = new FormData();
      if (consignData.items.length === 1) {
        formData.append("product_id", consignData.items[0].id);
      }
      formData.append("sell_type", consignData.method);
      formData.append("price", consignData.price);

      if (consignData.items.length === 1) {
        const result = await makeItemConsign(formData).unwrap();
        if (result.data) {
          toast.success("Item added for consignment");
        }
      } else {
        const result = await makeAllItemConsign(formData).unwrap();
        if (result.message) {
          toast.success("All Items added for consignment");
        }
      }

      setConsignDialogOpen(false);
      setConsignMethod("auction");
      setConsignPrice("");
    } catch (error) {
      console.error("Error submitting consignment:", error);
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Storage Room - Inventory</title>
      </Helmet>
      <div className="">
        <PageTitle title="Storage Inventory" />

        {/* Search Input and Sell All/Return All Buttons */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">
          <Input
            type="text"
            placeholder="Search inventory items..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full md:w-1/3 p-3 border border-gray-200 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
          />
          <div className="flex gap-2">
            <Button
              onClick={() => handleReturnAllItems()}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
            >
              <Boxes className="mr-2 h-4 w-4" /> Return All Items
            </Button>
            <Button
              onClick={handleSellAllItems}
              className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
            >
              <DollarSign className="mr-2 h-4 w-4" /> Sell All Items
            </Button>
          </div>
        </div>

        {/* Items Grid */}
        {isLoading || holidayLoading ? (
          <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
            <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
          </div>
        ) : isError || holidayError ? (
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
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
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
                  <div className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {item.status}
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

                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.color.split(",").map((color, index) => (
                      <span
                        key={index}
                        className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full"
                      >
                        {color}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleReturnItem(item)}
                      className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md transition-all duration-200"
                      size="sm"
                    >
                      <ArrowLeft className="mr-2 h-4 w-4" /> Return Item
                    </Button>
                    <Button
                      onClick={() => handleSellItem(item)}
                      className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md transition-all duration-200"
                      size="sm"
                    >
                      <DollarSign className="mr-2 h-4 w-4" /> Sell on
                      Consign.com
                    </Button>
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
                      ? "bg-indigo-600 text-white border-indigo-600 rounded-md shadow-md"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100 rounded-md shadow-md"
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

        {/* Calendar Modal for Returns */}
        <Dialog open={calendarOpen} onOpenChange={setCalendarOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Schedule {selectedItem ? "Item" : "All Items"} Return
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md border"
                disabled={(date) =>
                  date < new Date() ||
                  holidayDates.some((holiday) => isSameDay(date, holiday))
                }
                modifiers={{
                  holiday: (date) =>
                    holidayDates.some((holiday) => isSameDay(date, holiday)),
                }}
                modifiersClassNames={{
                  holiday:
                    "bg-red-100 text-red-600 hover:bg-red-200 cursor-not-allowed",
                }}
              />
              <RadioGroup
                value={returnType}
                onValueChange={(value) => setReturnType(value)}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Pick Up" id="pickup" />
                  <Label htmlFor="pickup">Pickup</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="Delivery" id="delivery" />
                  <Label htmlFor="delivery">Delivery</Label>
                </div>
              </RadioGroup>
            </div>
            <DialogFooter>
              <Button
                onClick={() => {
                  setCalendarOpen(false);
                  setSelectedDate(null);
                  setReturnType("Pick Up");
                }}
                variant="outline"
                className="rounded-md shadow-md"
              >
                Cancel
              </Button>
              <Button
                onClick={handleReturnSubmit}
                disabled={!selectedDate}
                className="bg-blue-500 hover:bg-blue-600 text-white rounded-md shadow-md"
              >
                Schedule Return
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Delivery Modal */}
        {isOpen && (
          <ItemDeliveryModal
            data={selectedItem}
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            onConfirm={handleDeliveryConfirm}
            isFullReturn={!selectedItem}
            selectedDate={selectedDate}
          />
        )}

        {/* Consignment Dialog */}
        <Dialog open={consignDialogOpen} onOpenChange={setConsignDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Consign {selectedItem ? "Item" : "All Items"} on Consign.com
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <RadioGroup
                value={consignMethod}
                onValueChange={setConsignMethod}
                className="space-y-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="auction" id="auction" />
                  <Label htmlFor="auction">Send to Auction</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="price" id="price" />
                  <Label htmlFor="price">Input Specific Price</Label>
                </div>
              </RadioGroup>
              {consignMethod === "price" && (
                <Input
                  type="number"
                  placeholder="Enter price"
                  value={consignPrice}
                  onChange={(e) => setConsignPrice(e.target.value)}
                  className="w-full rounded-md shadow-md"
                />
              )}
            </div>
            <DialogFooter>
              <Button
                onClick={() => setConsignDialogOpen(false)}
                variant="outline"
                className="rounded-md shadow-md"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConsignSubmit}
                disabled={consignMethod === "price" && !consignPrice}
                className="bg-green-500 hover:bg-green-600 text-white rounded-md shadow-md"
              >
                Submit Consignment
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default ItemsPage;
