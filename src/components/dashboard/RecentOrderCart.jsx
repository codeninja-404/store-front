import { useGetSuccessBookingsQuery } from "@/services/api/pages/dasrboard/bookingSlice";
import PageTitle from "@/shared/PageTitle";
import { Skeleton } from "../ui/skeleton";

function RecentOrderCart() {
  // Fetch bookings using your API slice hook
  const { data: bookingsData = [], isLoading } = useGetSuccessBookingsQuery();

  const successBookingData = bookingsData?.filter(
    (data) => data.status === "success"
  );

  return (
    <>
      <section className="pb-10">
        <PageTitle title="My Bookings" />

        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {isLoading
              ? [...Array(3)].map((_, ind) => (
                  <div
                    key={ind}
                    className="bg-white p-5 rounded-md shadow-custom"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <Skeleton className="h-6 w-32" /> {/* Title Skeleton */}
                        <Skeleton className="h-8 w-40 mt-2" />{" "}
                        {/* Size Skeleton */}
                      </div>
                      <Skeleton className="h-12 w-12 rounded-sm" />{" "}
                      {/* Icon Skeleton */}
                    </div>
                    <div className="flex justify-between items-center flex-wrap gap-3">
                      <Skeleton className="h-6 w-24 mt-7" />{" "}
                      {/* Amount Skeleton */}
                      <Skeleton className="h-8 w-20 rounded-full mt-7" />{" "}
                      {/* Status Skeleton */}
                    </div>
                  </div>
                ))
              : successBookingData?.map((storageBook, ind) => (
                  <div
                    key={ind}
                    className="bg-white p-5 rounded-md shadow-custom"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{storageBook?.title}</p>
                        <h2 className="text-xl font-semibold">
                          {`${storageBook?.width}' x ${storageBook?.height}'`}
                        </h2>
                      </div>
                      <div
                        style={{ backgroundColor: storageBook?.iconBg }}
                        className="rounded-sm p-3"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="44"
                          height="44"
                          viewBox="0 0 44 44"
                          fill="none"
                        >
                          <path
                            d="M22.32 39.6984V14.0984M19.3409 12.5626C19.6578 12.6337 19.9918 12.5466 20.2199 12.3184C20.4481 12.0902 20.5352 11.7561 20.4642 11.4393C20.1797 10.2774 19.1319 6.38661 18.056 5.31069C16.7155 3.97023 14.5339 3.96464 13.2 5.29847C11.8663 6.63221 11.8717 8.81388 13.2122 10.1544C14.3058 11.248 18.179 12.2782 19.3409 12.5626ZM22.5943 11.4392C22.5231 11.7562 22.6103 12.0901 22.8385 12.3183C23.0667 12.5465 23.4008 12.6335 23.7176 12.5625C24.8795 12.2781 28.7703 11.2303 29.8462 10.1543C31.1866 8.81388 31.1922 6.63221 29.8584 5.29838C28.5247 3.96465 26.343 3.97004 25.0024 5.3106C23.9089 6.40413 22.8787 10.2773 22.5943 11.4392ZM5.68003 23.0584H38.32C39.0269 23.0584 39.6 22.4853 39.6 21.7784V15.3784C39.6 14.6715 39.0269 14.0984 38.32 14.0984H5.68002C4.9731 14.0984 4.40002 14.6715 4.40002 15.3784V21.7784C4.40002 22.4853 4.9731 23.0584 5.68003 23.0584ZM36.4 23.0584V38.4184C36.4 39.1253 35.8269 39.6984 35.12 39.6984H8.88002C8.1731 39.6984 7.60002 39.1253 7.60002 38.4184V23.0584H36.4Z"
                            stroke="#137AFD"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                    </div>
                    <div className="flex justify-between items-center flex-wrap gap-3">
                      <p className="text-xl pt-7">
                        <span className="text-primary font-medium">
                          ${storageBook?.amount}
                        </span>
                      </p>

                      <button className="text-green-500 font-medium ring-1 ring-green-500 px-3 py-1 rounded-full bg-green-500/20 my-transition hover:cursor-pointer hover:bg-transparent">
                        {storageBook?.status}
                      </button>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default RecentOrderCart;
