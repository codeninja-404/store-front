// // // import { Helmet } from "react-helmet-async";
// // // import PageTitle from "@/shared/PageTitle";
// // // import CustomTable from "@/components/table/CustomTable";
// // // import { useState } from "react";
// // // import { useGetBookingsQuery } from "@/services/api/pages/dasrboard/bookingSlice";
// // // import { Loader2 } from "lucide-react";

// // // const TicketsPage = () => {
// // //   // Filter state for delivery type and status
// // //   const [filters, setFilters] = useState({
// // //     delivery_type: "", // self, pickup
// // //     status: "", // pending, canceled, completed
// // //   });

// // //   // Fetch bookings using your API slice hook
// // //   const { data: bookingsData = [], isLoading } = useGetBookingsQuery({
// // //     delivery_type: filters.delivery_type,
// // //     status: filters.status,
// // //   });

// // //   // Table columns definition
// // //   const columns = [
// // //     { key: "order_id", title: "Order ID", dataIndex: "order_id" },
// // //     { key: "name", title: "Customer Name", dataIndex: "name" },
// // //     { key: "phone", title: "Phone", dataIndex: "phone" },
// // //     { key: "email", title: "Email", dataIndex: "email" },
// // //     { key: "pickup_date", title: "Pickup Date", dataIndex: "pickup_date" },
// // //     { key: "status", title: "Status", dataIndex: "status" },
// // //   ];

// // //   // Update filters on change
// // //   const handleFilterChange = (e) => {
// // //     const { name, value } = e.target;
// // //     setFilters((prevFilters) => ({
// // //       ...prevFilters,
// // //       [name]: value,
// // //     }));
// // //   };

// // //   // Map the bookings data to table format
// // //   const data = bookingsData?.map((booking) => ({
// // //     key: booking.id,
// // //     order_id: booking.order_id,
// // //     name: booking.name,
// // //     phone: booking.phone,
// // //     email: booking.email,
// // //     pickup_date: booking.pickup_date,
// // //     delivery_type: booking.delivery_type,
// // //     status: booking.status,
// // //   }));

// // //   return (
// // //     <div>
// // //       <Helmet>
// // //         <title>Storage Room - My Bookings</title>
// // //       </Helmet>
// // //       <div className="mt-10 lg:mt-0">
// // //         <PageTitle title="Your Bookings" />
// // //         {/* Filters */}
// // //         <div className="mb-4 flex space-x-4">
// // //           {/* Delivery Type Filter */}
// // //           <select
// // //             name="delivery_type"
// // //             value={filters.delivery_type}
// // //             onChange={handleFilterChange}
// // //             className="border p-2 rounded"
// // //           >
// // //             <option value="">All Delivery Types</option>
// // //             <option value="self">Self</option>
// // //             <option value="pickup">Pickup</option>
// // //           </select>

// // //           {/* Status Filter */}
// // //           <select
// // //             name="status"
// // //             value={filters.status}
// // //             onChange={handleFilterChange}
// // //             className="border p-2 rounded"
// // //           >
// // //             <option value="">All Statuses</option>
// // //             <option value="pending">Pending</option>
// // //             <option value="canceled">Canceled</option>
// // //             <option value="completed">Completed</option>
// // //           </select>
// // //         </div>
// // //         {/* Table with bookings data */}
// // //         {isLoading ? (
// // //           <div className=" mx-auto h-[400px] w-[400px] flex justify-center items-center">
// // //             <Loader2 className="animate-spin size-16 text-my-primary mx-auto " />
// // //           </div>
// // //         ) : (
// // //           <CustomTable columns={columns} data={data} />
// // //         )}
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default TicketsPage;

// // import { Helmet } from "react-helmet-async";
// // import PageTitle from "@/shared/PageTitle";
// // import CustomTable from "@/components/table/CustomTable";
// // import { useState } from "react";

// // import { Loader2 } from "lucide-react";
// // import { useForm } from "react-hook-form";
// // import { useSelector } from "react-redux"; // For accessing user profile

// // import {
// //   useGetTicketQuery,
// //   usePostTicketMutation,
// // } from "@/services/api/pages/dasrboard/ticketSlice";
// // import { Label } from "@/components/ui/label";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";
// // import { Button } from "@/components/ui/button";

// // const TicketsPage = () => {
// //   // Filter state
// //   const [filters, setFilters] = useState({
// //     status: "", // Add status filter if needed
// //   });

// //   // Fetch tickets using API slice hook
// //   const { data: ticketsData = [], isLoading } = useGetTicketQuery({
// //     status: filters.status,
// //   });
// //   console.log(ticketsData);
// //   // Fetch user profile from Redux store
// //   const userProfile = useSelector((state) => state.auth.profile);

// //   // Table columns definition
// //   const columns = [
// //     { key: "name", title: "Name", dataIndex: "name" },
// //     { key: "email", title: "Email", dataIndex: "email" },
// //     { key: "phone", title: "Phone", dataIndex: "phone" },
// //     { key: "subject", title: "Subject", dataIndex: "subject" },
// //     { key: "message", title: "Message", dataIndex: "message" },
// //     { key: "created_at", title: "Created At", dataIndex: "created_at" },
// //   ];

// //   // Map the tickets data to table format
// //   const data = ticketsData?.data?.map((ticket) => ({
// //     key: ticket.id,
// //     name: ticket.name,
// //     email: ticket.email,
// //     phone: ticket.phone,
// //     subject: ticket.subject,
// //     message: ticket.message,
// //     created_at: new Date(ticket.created_at).toLocaleDateString(),
// //   }));

// //   // Modal form handlers
// //   const {
// //     register,
// //     handleSubmit,
// //     formState: { errors },
// //     reset,
// //   } = useForm({
// //     defaultValues: {
// //       name: userProfile?.name || "",
// //       email: userProfile?.email || "",
// //       phone: userProfile?.phone || "",
// //     },
// //   });

// //   const [postTicket] = usePostTicketMutation(); // Hook to post ticket

// //   // Form submission handler
// //   const handleFormSubmit = async (formData) => {
// //     try {
// //       await postTicket(formData); // Post the ticket data
// //       reset(); // Reset form after successful submission
// //     } catch (error) {
// //       console.error("Error submitting ticket:", error);
// //     }
// //   };

// //   return (
// //     <div>
// //       <Helmet>
// //         <title>Storage Room - My Tickets</title>
// //       </Helmet>
// //       <div className="mt-10 lg:mt-0">
// //         <PageTitle title="Your Tickets" />

// //         {/* Table with tickets data */}
// //         {isLoading ? (
// //           <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
// //             <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
// //           </div>
// //         ) : (
// //           <CustomTable columns={columns} data={data} />
// //         )}
// //       </div>

// //       {/* Modal Form to Add Ticket */}
// //       <form
// //         onSubmit={handleSubmit(handleFormSubmit)}
// //         className="bg-[#F2F9FF] p-4 md:p-8 lg:py-[60px] lg:px-[48px] grid grid-cols-2 gap-x-4 gap-y-8"
// //       >
// //         <div className="col-span-2 grid w-full items-center gap-1.5">
// //           <Label htmlFor="yourName">Your Name</Label>
// //           <Input
// //             type="text"
// //             id="yourName"
// //             placeholder="Your Name"
// //             {...register("name", { required: true })}
// //           />
// //           {errors.name && (
// //             <span className="text-xs font-semibold text-red-500">
// //               Please provide your name!
// //             </span>
// //           )}
// //         </div>
// //         <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
// //           <Label htmlFor="email">Email</Label>
// //           <Input
// //             type="email"
// //             id="email"
// //             placeholder="Email"
// //             {...register("email", { required: true })}
// //           />
// //           {errors.email && (
// //             <span className="text-xs font-semibold text-red-500">
// //               Please provide your email!
// //             </span>
// //           )}
// //         </div>
// //         <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
// //           <Label htmlFor="tel">Telephone</Label>
// //           <Input
// //             type="number"
// //             id="tel"
// //             placeholder="Telephone"
// //             {...register("phone", { required: true })}
// //           />
// //           {errors.phone && (
// //             <span className="text-xs font-semibold text-red-500">
// //               Please provide your number!
// //             </span>
// //           )}
// //         </div>
// //         <div className="col-span-2 grid w-full items-center gap-1.5">
// //           <Label htmlFor="subject">Subject</Label>
// //           <Input
// //             type="text"
// //             id="subject"
// //             placeholder="Subject"
// //             {...register("subject", { required: true })}
// //           />
// //           {errors.subject && (
// //             <span className="text-xs font-semibold text-red-500">
// //               Provide your subject
// //             </span>
// //           )}
// //         </div>

// //         <div className="col-span-2 grid w-full gap-1.5">
// //           <Label htmlFor="message">Comments / Questions</Label>
// //           <Textarea
// //             rows={8}
// //             id="message"
// //             placeholder="Comments"
// //             {...register("message", { required: true })}
// //           />
// //           {errors.message && (
// //             <span className="text-xs font-semibold text-red-500">
// //               Enter your message
// //             </span>
// //           )}
// //         </div>
// //         <div></div>
// //         <Button className="ml-auto">Submit</Button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default TicketsPage;

// import { Helmet } from "react-helmet-async";
// import PageTitle from "@/shared/PageTitle";
// import CustomTable from "@/components/table/CustomTable";
// import { useState } from "react";
// import { Loader2 } from "lucide-react";
// import { useForm } from "react-hook-form";
// import { useSelector } from "react-redux";
// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogTrigger,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";

// import {
//   useGetTicketQuery,
//   usePostTicketMutation,
// } from "@/services/api/pages/dasrboard/ticketSlice";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";

// const TicketsPage = () => {
//   // Filter state
//   const [filters, setFilters] = useState({
//     status: "", // Add status filter if needed
//   });

//   // Refetch the tickets when refresh is triggered
//   const {
//     data: ticketsData = [],
//     isLoading,
//     refetch,
//   } = useGetTicketQuery({
//     status: filters.status,
//   });

//   // Fetch user profile from Redux store
//   const userProfile = useSelector((state) => state.auth.profile);

//   // Table columns definition
//   const columns = [
//     { key: "name", title: "Name", dataIndex: "name" },
//     { key: "email", title: "Email", dataIndex: "email" },
//     { key: "phone", title: "Phone", dataIndex: "phone" },
//     { key: "subject", title: "Subject", dataIndex: "subject" },
//     { key: "message", title: "Message", dataIndex: "message" },
//     { key: "created_at", title: "Created At", dataIndex: "created_at" },
//   ];

//   // Map the tickets data to table format
//   const data = ticketsData?.data?.map((ticket) => ({
//     key: ticket.id,
//     name: ticket.name,
//     email: ticket.email,
//     phone: ticket.phone,
//     subject: ticket.subject,
//     message: ticket.message,
//     created_at: new Date(ticket.created_at).toLocaleDateString(),
//   }));

//   // Modal form handlers
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     reset,
//   } = useForm({
//     defaultValues: {
//       name: userProfile?.name || "",
//       email: userProfile?.email || "",
//       phone: userProfile?.phone || "",
//     },
//   });

//   const [postTicket] = usePostTicketMutation(); // Hook to post ticket

//   // Form submission handler
//   const handleFormSubmit = async (formData) => {
//     try {
//       await postTicket(formData); // Post the ticket data
//       reset(); // Reset form after successful submission
//       refetch(); // Refresh the data after adding a ticket
//     } catch (error) {
//       console.error("Error submitting ticket:", error);
//     }
//   };

//   return (
//     <div>
//       <Helmet>
//         <title>Storage Room - My Tickets</title>
//       </Helmet>
//       <div className="mt-10 lg:mt-0">
//         <PageTitle title="Your Tickets" />

//         {/* Refresh Button */}
//         <Button onClick={refetch} className="mb-4">
//           Refresh Tickets
//         </Button>

//         {/* Table with tickets data */}
//         {isLoading ? (
//           <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
//             <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
//           </div>
//         ) : (
//           <CustomTable columns={columns} data={data} />
//         )}
//       </div>

//       {/* Add Ticket Modal */}
//       <Dialog>
//         <DialogTrigger asChild>
//           <Button className="mt-4">Add Ticket</Button>
//         </DialogTrigger>
//         <DialogContent>
//           <DialogHeader>
//             <DialogTitle>Add New Ticket</DialogTitle>
//           </DialogHeader>

//           {/* Modal Form to Add Ticket */}
//           <form
//             onSubmit={handleSubmit(handleFormSubmit)}
//             className="grid grid-cols-2 gap-x-4 gap-y-8"
//           >
//             <div className="col-span-2 grid w-full items-center gap-1.5">
//               <Label htmlFor="yourName">Your Name</Label>
//               <Input
//                 type="text"
//                 id="yourName"
//                 placeholder="Your Name"
//                 {...register("name", { required: true })}
//               />
//               {errors.name && (
//                 <span className="text-xs font-semibold text-red-500">
//                   Please provide your name!
//                 </span>
//               )}
//             </div>
//             <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
//               <Label htmlFor="email">Email</Label>
//               <Input
//                 type="email"
//                 id="email"
//                 placeholder="Email"
//                 {...register("email", { required: true })}
//               />
//               {errors.email && (
//                 <span className="text-xs font-semibold text-red-500">
//                   Please provide your email!
//                 </span>
//               )}
//             </div>
//             <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
//               <Label htmlFor="tel">Telephone</Label>
//               <Input
//                 type="number"
//                 id="tel"
//                 placeholder="Telephone"
//                 {...register("phone", { required: true })}
//               />
//               {errors.phone && (
//                 <span className="text-xs font-semibold text-red-500">
//                   Please provide your number!
//                 </span>
//               )}
//             </div>
//             <div className="col-span-2 grid w-full items-center gap-1.5">
//               <Label htmlFor="subject">Subject</Label>
//               <Input
//                 type="text"
//                 id="subject"
//                 placeholder="Subject"
//                 {...register("subject", { required: true })}
//               />
//               {errors.subject && (
//                 <span className="text-xs font-semibold text-red-500">
//                   Provide your subject
//                 </span>
//               )}
//             </div>

//             <div className="col-span-2 grid w-full gap-1.5">
//               <Label htmlFor="message">Comments / Questions</Label>
//               <Textarea
//                 rows={8}
//                 id="message"
//                 placeholder="Comments"
//                 {...register("message", { required: true })}
//               />
//               {errors.message && (
//                 <span className="text-xs font-semibold text-red-500">
//                   Enter your message
//                 </span>
//               )}
//             </div>

//             <DialogFooter>
//               <Button type="submit" className="ml-auto">
//                 Submit
//               </Button>
//             </DialogFooter>
//           </form>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// };

// export default TicketsPage;

import { Helmet } from "react-helmet-async";
import PageTitle from "@/shared/PageTitle";
import CustomTable from "@/components/table/CustomTable";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import toast from "react-hot-toast"; // Import toast for notifications
import {
  useGetTicketQuery,
  usePostTicketMutation,
} from "@/services/api/pages/dasrboard/ticketSlice";

const TicketsPage = () => {
  const [filters, setFilters] = useState({
    status: "", // Add status filter if needed
  });

  const {
    data: ticketsData = [],
    isLoading,
    refetch,
  } = useGetTicketQuery({
    status: filters.status,
  });

  const userProfile = useSelector((state) => state.auth.profile);

  const columns = [
    { key: "name", title: "Name", dataIndex: "name" },
    { key: "email", title: "Email", dataIndex: "email" },
    { key: "phone", title: "Phone", dataIndex: "phone" },
    { key: "subject", title: "Subject", dataIndex: "subject" },
    { key: "message", title: "Message", dataIndex: "message" },
    { key: "created_at", title: "Created At", dataIndex: "created_at" },
  ];

  const data = ticketsData?.data?.map((ticket) => ({
    key: ticket.id,
    name: ticket.name,
    email: ticket.email,
    phone: ticket.phone,
    subject: ticket.subject,
    message: ticket.message,
    created_at: new Date(ticket.created_at).toLocaleDateString(),
  }));

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      name: userProfile?.name || "",
      email: userProfile?.email || "",
      phone: userProfile?.phone || "",
    },
  });

  const [postTicket] = usePostTicketMutation();
  const [isDialogOpen, setIsDialogOpen] = useState(false); // State to manage modal visibility

  const handleFormSubmit = async (formData) => {
    try {
      await postTicket(formData).unwrap(); // Ensure unwrap() for proper error handling
      toast.success("Ticket submitted successfully!"); // Show success toast
      reset(); // Reset form
      refetch(); // Refresh the tickets
      setIsDialogOpen(false); // Close the modal on success
    } catch (error) {
      toast.error("Error submitting ticket, please try again!"); // Show error toast
    }
  };

  return (
    <div>
      <Helmet>
        <title>Storage Room - Help Tickets</title>
      </Helmet>
      <div className="mt-10 lg:mt-0">
        <PageTitle title="Your Tickets" />

        {/* Refresh Button */}
        <div className="flex justify-between">
          <Button onClick={refetch} className="mb-4">
            Refresh Tickets
          </Button>
          {/* Add Ticket Modal */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="">Add Ticket</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Ticket</DialogTitle>
              </DialogHeader>

              <form
                onSubmit={handleSubmit(handleFormSubmit)}
                className="grid grid-cols-2 gap-x-4 gap-y-8"
              >
                <div className="col-span-2 grid w-full items-center gap-1.5">
                  <Label htmlFor="yourName">Your Name</Label>
                  <Input
                    type="text"
                    id="yourName"
                    placeholder="Your Name"
                    {...register("name", { required: true })}
                  />
                  {errors.name && (
                    <span className="text-xs font-semibold text-red-500">
                      Please provide your name!
                    </span>
                  )}
                </div>
                <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    type="email"
                    id="email"
                    placeholder="Email"
                    {...register("email", { required: true })}
                  />
                  {errors.email && (
                    <span className="text-xs font-semibold text-red-500">
                      Please provide your email!
                    </span>
                  )}
                </div>
                <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
                  <Label htmlFor="tel">Telephone</Label>
                  <Input
                    type="number"
                    id="tel"
                    placeholder="Telephone"
                    {...register("phone", { required: true })}
                  />
                  {errors.phone && (
                    <span className="text-xs font-semibold text-red-500">
                      Please provide your number!
                    </span>
                  )}
                </div>
                <div className="col-span-2 grid w-full items-center gap-1.5">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    type="text"
                    id="subject"
                    placeholder="Subject"
                    {...register("subject", { required: true })}
                  />
                  {errors.subject && (
                    <span className="text-xs font-semibold text-red-500">
                      Provide your subject
                    </span>
                  )}
                </div>

                <div className="col-span-2 grid w-full gap-1.5">
                  <Label htmlFor="message">Comments / Questions</Label>
                  <Textarea
                    rows={8}
                    id="message"
                    placeholder="Comments"
                    {...register("message", { required: true })}
                  />
                  {errors.message && (
                    <span className="text-xs font-semibold text-red-500">
                      Enter your message
                    </span>
                  )}
                </div>

                <DialogFooter>
                  <Button type="submit" className="w-full ">
                    Submit
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        {/* Table with tickets data */}
        {isLoading ? (
          <div className="mx-auto h-[400px] w-[400px] flex justify-center items-center">
            <Loader2 className="animate-spin size-16 text-my-primary mx-auto" />
          </div>
        ) : (
          <CustomTable columns={columns} data={data} />
        )}
      </div>
    </div>
  );
};

export default TicketsPage;
