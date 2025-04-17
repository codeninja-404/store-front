import CustomTable from "@/components/table/CustomTable";
import { useGetBookingsQuery } from "@/services/api/pages/dasrboard/bookingSlice";

function RecentBookings() {
  // Define columns for CustomTable
  const columns = [
    {
      title: "Date",
      dataIndex: "created_at",
      key: "date",
      render: (created_at) => new Date(created_at).toLocaleDateString(),
    },
    {
      title: "Booking ID",
      dataIndex: "order_id",
      key: "bookingId",
    },
    {
      title: "Package",
      dataIndex: "term_length",
      key: "package",
    },
    {
      title: "Storage Address",
      dataIndex: "address",
      key: "storageAddress",
      width: 50,
    },
    {
      title: "Size",
      dataIndex: "title",
      key: "size",
      render: (_, data) => <>{`${data.height}" x ${data.width}"`}</>,
    },

    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        if (status === "success") {
          return (
            <span className="text-[#00B69B] text-xs bg-[#ccf0eb] px-3 py-2 rounded-md">
              Completed
            </span>
          );
        } else if (status === "processing" || status === "pending") {
          return (
            <span className="text-[#6226EF] text-xs bg-[#e0d4fc] px-3 py-2 rounded-md">
              Processing
            </span>
          );
        } else {
          return (
            <span className="text-[#EF3826] text-xs bg-[#fcd7d4] px-3 py-2 rounded-md">
              Rejected
            </span>
          );
        }
      },
    },
    {
      title: "Monthly Fee",
      dataIndex: "monthly_fee",
      key: "monthlyFee",
      render: (monthly_fee) => (
        <span className="text-[#6226EF]  bg-[#e0d4fc] px-3 py-1 rounded-md">
          ${monthly_fee}/month
        </span>
      ),
    },
  ];

  // Fetch the bookings data from the API
  const { data: bookingsData = [], isLoading } = useGetBookingsQuery({
    delivery_type: "",
    status: "",
  });

  // Make a shallow copy of the data and sort bookings based on `created_at`
  const sortedBookings = [...bookingsData]?.sort(
    (a, b) => new Date(b?.created_at) - new Date(a?.created_at)
  );

  return (
    <section className="bg-white overflow-hidden rounded-lg border border-gray-200 shadow-md">
      <h2 className="text-2xl font-bold mb-4 lg:mb-6 p-5 pb-0 pr-0">
        My Storage Units
      </h2>

      {/* CustomTable with sorted bookings data */}
      <CustomTable
        columns={columns}
        data={sortedBookings}
        rowKey="id"
        isPagination={true}
        loading={isLoading} // Show loading state if data is being fetched
      />
    </section>
  );
}

export default RecentBookings;
