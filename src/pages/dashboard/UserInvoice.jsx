import CustomTable from "@/components/table/CustomTable";
import { useGetInvoicesQuery } from "@/services/api/pages/invoiceSlice";
import PageTitle from "@/shared/PageTitle";
import { Download } from "lucide-react";
import { Helmet } from "react-helmet-async";

const UserInvoice = () => {
  const columns = [
    { key: "order_id", title: "Order ID", dataIndex: "order_id" },
    { key: "invoice_id", title: "Invoice ID", dataIndex: "invoice_id" },
    { key: "name", title: "Name", dataIndex: "name" },
    { key: "email", title: "Email", dataIndex: "email" },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      render: (text) => text.charAt(0).toUpperCase() + text.slice(1),
    },
    {
      key: "actions",
      title: "Actions",
      dataIndex: "actions",
      render: (_, record) => (
        <div className="flex space-x-2">
          {/* Download button */}
          <button
            onClick={() => {
              if (record.receipt_url) {
                window.open(record.receipt_url, "_blank"); // Open the receipt in a new tab
              } else {
                console.log("No receipt URL available");
              }
            }}
            className="border-2 text-gray-400 border-gray-400 p-2 rounded-lg"
          >
            <Download className="h-5 w-5" />
          </button>
        </div>
      ),
    },
  ];

  const { data: getUserInvoiceData } = useGetInvoicesQuery();

  const data = getUserInvoiceData?.map((invoices) => ({
    key: invoices.id,
    order_id: invoices.order_id,
    invoice_id: invoices.invoice_id,
    name: invoices.name,
    email: invoices.email,
    status: invoices.status,
    receipt_url: invoices.receipt_url,
  }));

  return (
    <div>
      <Helmet>
        <title>Storage Room - My Invoices</title>
      </Helmet>
      <div className=" mt-10 lg:mt-0">
        <PageTitle title="Your Invoice" />
        <CustomTable columns={columns} data={data} />
      </div>
    </div>
  );
};

export default UserInvoice;
