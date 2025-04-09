import { useGetSuccessBookingsQuery } from "@/services/api/pages/dasrboard/bookingSlice";
import { useGetMyTicketsQuery } from "@/services/api/pages/dasrboard/ticketSlice";
import { useGetInvoicesQuery } from "@/services/api/pages/invoiceSlice";
import PageTitle from "@/shared/PageTitle";
import { Skeleton } from "../ui/skeleton";

function StorageBookings() {
  // Fetch bookings using your API slice hook
  const { data: bookingsData = [], isLoading } = useGetSuccessBookingsQuery();
  const { data: getUserInvoiceData, isLoading: isGetInvoiceLoading } =
    useGetInvoicesQuery();

  const { data: getMyTicketData = [], isLoading: isGetMyTicketsLoading } =
    useGetMyTicketsQuery();

  const successBookingData = bookingsData?.filter(
    (data) => data.status === "success"
  );

  const pendingBookingData = bookingsData?.filter(
    (data) => data.status === "pending"
  );

  const rejectedBookingData = bookingsData?.filter((data) => {
    return data.status !== "success" && data.status !== "pending";
  });

  // const paidInvoicesData = getUserInvoiceData?.filter(
  //   (data) => data.status === "paid"
  // );
  return (
    <>
      <section className="pb-10">
        <PageTitle title="My Invoices" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {/* total tickets */}
          <div className="bg-white p-5 rounded-md shadow-md">
            <h2 className="text-lg font-semibold">Total Invoice</h2>
            <p className="text-2xl font-bold text-green-500">
              {getUserInvoiceData?.length}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-10">
        <PageTitle title="Help Tickets" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {/* total tickets */}
          <div className="bg-white p-5 rounded-md shadow-md">
            <h2 className="text-lg font-semibold">Total Tickets</h2>
            <p className="text-2xl font-bold text-green-500">
              {getMyTicketData?.length}
            </p>
          </div>
          {/* pending tickets */}
          <div className="bg-white p-5 rounded-md shadow-md">
            <h2 className="text-lg font-semibold">Pending Tickets</h2>
            <p className="text-2xl font-bold text-blue-500">0</p>
          </div>

          {/* cancel tickets */}
          <div className="bg-white p-5 rounded-md shadow-md">
            <h2 className="text-lg font-semibold">Cancelled Tickets</h2>
            <p className="text-2xl font-bold text-red-500">0</p>
          </div>
        </div>

        {/* <div className="mb-6">
          <h1 className="text-xl font-bold text-gray-800">
            Total{" "}
            <span className="text-green-500"> {getMyTicketData?.length}</span>{" "}
            Tickets
          </h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {isGetMyTicketsLoading ? (
            <>
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-32 w-full" />
            </>
          ) : (
            getMyTicketData?.map((ticket) => (
              <div
                key={ticket?.id}
                className="bg-white p-5 rounded-md shadow-md space-y-2"
              >
                <div className="text-lg md:text-xl font-semibold">
                  Name:{" "}
                  <span className="text-base text-muted-foreground">
                    {ticket?.name}
                  </span>
                </div>
                <div className="text-lg md:text-xl font-semibold">
                  Email:{" "}
                  <span className="text-base text-muted-foreground">
                    {ticket?.email}
                  </span>
                </div>
                <div className="text-lg md:text-xl font-semibold">
                  Phone Number:{" "}
                  <span className="text-base text-muted-foreground">
                    {ticket?.phone}
                  </span>
                </div>
                <div className="text-lg md:text-xl font-semibold">
                  Subject:{" "}
                  <span className="text-base text-muted-foreground">
                    {ticket?.subject}
                  </span>
                </div>
                <div className="text-lg md:text-xl font-semibold">
                  Message:{" "}
                  <span className="text-base text-muted-foreground">
                    {ticket?.message}
                  </span>
                </div>
                <div className="text-lg md:text-xl font-semibold">
                  Date:{" "}
                  <span className="text-base text-muted-foreground">
                    {new Date(ticket?.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div> */}
      </section>

      <section className="mb-8">
        <PageTitle title="My Orders" />
        {/* orders */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {/* Skeleton for Completed Orders */}
            <div className="bg-white p-5 rounded-md shadow-md">
              <h2 className="text-lg font-semibold">Completed Orders</h2>
              <Skeleton className="h-8 w-20" />
            </div>

            {/* Skeleton for Pending Orders */}
            <div className="bg-white p-5 rounded-md shadow-md">
              <h2 className="text-lg font-semibold">Pending Orders</h2>
              <Skeleton className="h-8 w-20" />
            </div>

            {/* Skeleton for Canceled Orders */}
            <div className="bg-white p-5 rounded-md shadow-md">
              <h2 className="text-lg font-semibold">Cancelled Orders</h2>
              <Skeleton className="h-8 w-20" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {/* complete orders */}
            <div className="bg-white p-5 rounded-md shadow-md">
              <h2 className="text-lg font-semibold">Completed Orders</h2>
              <p className="text-2xl font-bold text-green-500">
                {successBookingData?.length}
              </p>
            </div>

            {/* pending orders */}
            <div className="bg-white p-5 rounded-md shadow-md">
              <h2 className="text-lg font-semibold">Pending Orders</h2>
              <p className="text-2xl font-bold text-blue-500">
                {pendingBookingData?.length}
              </p>
            </div>

            {/* cancel orders */}
            <div className="bg-white p-5 rounded-md shadow-md">
              <h2 className="text-lg font-semibold">Cancelled Orders</h2>
              <p className="text-2xl font-bold text-red-500">
                {rejectedBookingData?.length}
              </p>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default StorageBookings;
