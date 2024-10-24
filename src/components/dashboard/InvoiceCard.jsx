import { useGetInvoicesQuery } from "@/services/api/pages/invoiceSlice";
import PageTitle from "@/shared/PageTitle";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

function InvoiceCard() {
  const { data: getUserInvoiceData, isLoading: isGetInvoiceLoading } =
    useGetInvoicesQuery();
  const paidInvoicesData = getUserInvoiceData?.filter(
    (data) => data.status === "paid"
  );
  return (
    <>
      {" "}
      <section className="pb-10">
        <PageTitle title="My Invoices" />

        {/* storage bookings */}
        <div className="">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {isGetInvoiceLoading ? (
              [...Array(3)].map((_, ind) => (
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
            ) : paidInvoicesData?.length > 0 ? (
              paidInvoicesData?.map((invoice, ind) => (
                <div
                  key={ind}
                  className="bg-white p-5 rounded-md shadow-custom"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-xl font-semibold">{invoice?.name}</h2>
                      <p className="font-medium text-wrap break-words">
                        {invoice?.email}
                      </p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center flex-wrap gap-3">
                    <div className="my-2 flex flex-col gap-1 justify-normal items-start">
                      <p className="font-medium text-gray-800">
                        Invoice id:{" "}
                        <span className="text-xs text-muted-foreground">
                          {invoice?.invoice_id}
                        </span>
                      </p>
                      <p className="font-medium text-gray-800 break-words text-wrap inline-block">
                        Order id:{" "}
                        <span className="text-xs text-muted-foreground inline-block text-wrap break-words">
                          {invoice?.order_id}
                        </span>
                      </p>
                    </div>
                    <div className="flex justify-between items-center flex-wrap gap-3 w-full">
                      <Button asChild size="sm" className="!text-xs !p-2 !py-1">
                        <a href={invoice?.receipt_url} target="_blank">
                          Get Invoice
                        </a>
                      </Button>

                      <button className="text-green-500 font-medium ring-1 ring-green-500 px-3 py-1 rounded-full bg-green-500/20 my-transition hover:cursor-pointer hover:bg-transparent">
                        {invoice?.status}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <span className="text-red-500 font-semibold">
                No Invoice Found
              </span>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default InvoiceCard;
