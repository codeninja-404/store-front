import { Helmet } from "react-helmet-async";
import PageTitle from "@/shared/PageTitle";
import CustomTable from "@/components/table/CustomTable";
import { useState } from "react";
import { useGetBookingsQuery } from "@/services/api/pages/dasrboard/bookingSlice";
import { Loader2 } from "lucide-react";

const MyBookingsPage = () => {
  // Filter state for delivery type and status
  const [filters, setFilters] = useState({
    delivery_type: "", // self, pickup
    status: "", // pending, canceled, completed
  });

  // Fetch bookings using your API slice hook
  const { data: bookingsData = [], isLoading } = useGetBookingsQuery({
    delivery_type: filters.delivery_type,
    status: filters.status,
  });

  // Table columns definition
  const columns = [
    { key: "order_id", title: "Order ID", dataIndex: "order_id" },
    { key: "name", title: "Name", dataIndex: "name" },
    { key: "phone", title: "Phone", dataIndex: "phone" },
    { key: "email", title: "Email", dataIndex: "email" },
    { key: "pickup_date", title: "Pickup Date", dataIndex: "pickup_date" },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      render: (text) => text.charAt(0).toUpperCase() + text.slice(1),
    },
  ];

  // Update filters on change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prevFilters) => ({
      ...prevFilters,
      [name]: value,
    }));
  };

  // Map the bookings data to table format
  const data = bookingsData?.map((booking) => ({
    key: booking.id,
    order_id: booking.order_id,
    name: booking.name,
    phone: booking.phone,
    email: booking.email,
    pickup_date: booking.pickup_date,
    delivery_type: booking.delivery_type,
    status: booking.status,
  }));

  return (
    <div>
      <Helmet>
        <title>Storage Room - My Bookings</title>
      </Helmet>
      <div className="mt-10 lg:mt-0">
        <PageTitle title="Your Bookings" />
        {/* Filters */}
        <div className="mb-4 flex space-x-4">
          {/* Delivery Type Filter */}
          <select
            name="delivery_type"
            value={filters.delivery_type}
            onChange={handleFilterChange}
            className="border p-2 rounded"
          >
            <option value="">All Delivery Types</option>
            <option value="self">Self</option>
            <option value="pickup">Pickup</option>
          </select>

          {/* Status Filter */}
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="border p-2 rounded"
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="canceled">Canceled</option>
            <option value="completed">Completed</option>
          </select>
        </div>
        {/* Table with bookings data */}
        {isLoading ? (
          <div className=" mx-auto h-[400px] w-[400px] flex justify-center items-center">
            <Loader2 className="animate-spin size-16 text-my-primary mx-auto " />
          </div>
        ) : (
          <CustomTable columns={columns} data={data} />
        )}
      </div>
    </div>
  );
};

export default MyBookingsPage;
