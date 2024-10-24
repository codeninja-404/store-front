import logo from "@/assets/logo.png";
import { Separator } from "@/components/ui/separator";

import {
  Document,
  Page,
  PDFDownloadLink,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";

// Styles for the PDF
const pdfStyles = StyleSheet.create({
  page: { padding: 30 },
  section: { marginBottom: 10, padding: 10, fontSize: 12 },
  header: { fontSize: 24, marginBottom: 20, textAlign: "center" },
  contactInfo: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  table: { width: "100%", borderCollapse: "collapse", marginBottom: 20 },
  tableRow: { display: "flex", flexDirection: "row" },
  tableCell: { flexGrow: 1, padding: 5, borderBottom: "1px solid black" },
  total: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "right",
    marginTop: 10,
  },
});

// PDF Document for downloading
const InvoicePDF = () => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      <View style={pdfStyles.header}>
        <Text>Invoice</Text>
      </View>
      <View style={pdfStyles.contactInfo}>
        <View>
          <Text>Phone: +01323728771</Text>
          <Text>Email: Storageroom@gmail.com</Text>
          <Text>Address: 230 Road No. 98, New York, US</Text>
        </View>
        <View>
          <Text>MR. John Alex</Text>
          <Text>Phone: +0987634657</Text>
          <Text>Email: johnalex@gmail.com</Text>
          <Text>Address: 115 New King, London</Text>
        </View>
      </View>
      <View style={pdfStyles.section}>
        <Text>Invoice #: 78321492</Text>
        <Text>Account No: 87987634657</Text>
        <Text>Invoice Date: Aug 12, 2016</Text>
        <Text>Balance Due: $63542</Text>
      </View>
      <View style={pdfStyles.table}>
        <View style={pdfStyles.tableRow}>
          <Text style={pdfStyles.tableCell}>Service Description</Text>
          <Text style={pdfStyles.tableCell}>Rate</Text>
          <Text style={pdfStyles.tableCell}>Details</Text>
          <Text style={pdfStyles.tableCell}>Total</Text>
        </View>
        <View style={pdfStyles.tableRow}>
          <Text style={pdfStyles.tableCell}>10’*15’ / 3 Month Booking</Text>
          <Text style={pdfStyles.tableCell}>$126</Text>
          <Text style={pdfStyles.tableCell}>3 Month</Text>
          <Text style={pdfStyles.tableCell}>$126</Text>
        </View>
        {/* Add more rows as necessary */}
      </View>
      <Text style={pdfStyles.total}>Paid Total: $63542</Text>
    </Page>
  </Document>
);

function Invoice() {
  return (
    <main>
      <div>
        <div className="container">
          <img src={logo} alt="" />

          {/* invoice contact info data */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-8">
            {/* contact info */}
            <div>
              <div className="space-y-5">
                <div className="flex items-center gap-2">
                  <div className="bg-primary rounded-full size-12 text-white  flex justify-center items-center ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-phone"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-black">+01323728771</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-primary rounded-full size-12 text-white  flex justify-center items-center ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-mail"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <p className="font-semibold text-black">
                    Storageroom@gmail.com
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="bg-primary rounded-full size-12 text-white  flex justify-center items-center ">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-house"
                    >
                      <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
                      <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    </svg>
                  </div>
                  <p className="font-semibold text-black">
                    230 Road No. 98 New York US
                  </p>
                </div>
              </div>

              <Separator className="mt-6" />

              <div className="mt-6 space-y-2">
                <h4 className="font-semibold text-lg">MR. John Alex</h4>
                <p className="flex items-center gap-2">
                  Phone:{" "}
                  <span className="font-medium text-black text-sm">
                    +0987634657
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  E-Mail:{" "}
                  <span className="font-medium text-black text-sm">
                    johnalex@gmail.com
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  Address:{" "}
                  <span className="font-medium text-black text-sm">
                    115 New King, London
                  </span>
                </p>
              </div>
            </div>

            {/* invoice info */}
            <div className="mx-4">
              <div className="bg-[#112B5A] p-4">
                <h3 className="text-[#FF452F] font-inter text-4xl font-semibold mb-3">
                  Invoice
                </h3>
                <strong className="text-white font-poppins text-xl">
                  #78321492
                </strong>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2">
                  <button className="size-4 bg-[#FF452F]"></button>
                  <p className="flex items-center gap-2">
                    Account NO :{" "}
                    <span className="font-medium text-black text-sm">
                      87987634657
                    </span>
                  </p>
                </div>{" "}
                <div className="flex items-center gap-2">
                  <button className="size-4 bg-[#FF452F]"></button>
                  <p className="flex items-center gap-2">
                    Invoice Date :{" "}
                    <span className="font-medium text-black text-sm">
                      Aug, 12, 2016
                    </span>
                  </p>
                </div>
              </div>

              <Separator className="mt-6" />
              <div className="mt-6">
                <h3 className="text-xl text-[#575863]">Balance Due</h3>
                <strong className="text-[40px] font-poppins font-bold">
                  $63542
                </strong>
              </div>
            </div>
          </div>
        </div>
        {/* invoice table */}
        <div className="container mt-10 mb-20 overflow-x-scroll">
          <table className="w-full text-left border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 p-4">
                  Service Description
                </th>
                <th className="border border-gray-300 p-4">Rate</th>
                <th className="border border-gray-300 p-4">Details</th>
                <th className="border border-gray-300 p-4">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border border-gray-300">
                <td className="border border-gray-300 p-4">
                  10’*15’ / 3 Month Booking
                </td>
                <td className="border border-gray-300 p-4">$126</td>
                <td className="border border-gray-300 p-4">3 Month</td>
                <td className="border border-gray-300 p-4">$126</td>
              </tr>
              <tr className="border border-gray-300">
                <td className="border border-gray-300 p-4">
                  10’*15’ / 3 Month Booking
                </td>
                <td className="border border-gray-300 p-4">$126</td>
                <td className="border border-gray-300 p-4">3 Month</td>
                <td className="border border-gray-300 p-4">$126</td>
              </tr>
              <tr className="border border-gray-300">
                <td className="border border-gray-300 p-4">
                  10’*15’ / 3 Month Booking
                </td>
                <td className="border border-gray-300 p-4">$126</td>
                <td className="border border-gray-300 p-4">3 Month</td>
                <td className="border border-gray-300 p-4">$126</td>
              </tr>
              <tr className="border border-gray-300">
                <td
                  rowSpan={3}
                  className="border border-gray-300 p-4 space-y-2"
                >
                  <h3>Paid Total: $63542</h3>
                  <p className="flex items-center gap-2">
                    PayPal:{" "}
                    <span className="font-medium text-black text-sm">
                      johnalex@gmail.com
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    Payment:{" "}
                    <span className="font-medium text-black text-sm">
                      Master Card, Visa, Cheque
                    </span>
                  </p>
                </td>
                <td colSpan={2} className="border border-gray-300 p-4">
                  <h4 className="text-primary font-semibold">Sub Total</h4>
                </td>
                <td className="border border-gray-300 p-4 text-primary font-medium">
                  $271
                </td>
              </tr>{" "}
              <tr className="border border-gray-300">
                <td colSpan={2} className="border border-gray-300 p-4">
                  <h4 className="font-semibold">Tax. Vat 15%</h4>
                </td>
                <td className="border border-gray-300 p-4 font-medium">
                  $40.65
                </td>
              </tr>{" "}
              <tr className="border border-gray-300">
                <td colSpan={2} className="border border-gray-300 p-4">
                  <h4 className="font-semibold">Discount</h4>
                </td>
                <td className="border border-gray-300 p-4  font-medium">
                  $10.65
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="container grid grid-cols-1 md:grid-cols-3 gap-10 my-8">
          <div className="col-span-2">
            <h3 className="text-xl font-semibold border-t-2 pt-3 border-black inline-block">
              Terms & Conditions
            </h3>
            <p className="max-w-2xl">
              By using our services, you agree to comply with our Terms &
              Conditions, which outline the rights, responsibilities, and
              obligations of both parties. We strive to provide a transparent
              and fair service, ensuring your experience with us is secure and
              satisfactory. Please review these terms carefully to understand
              the scope of our offerings and any limitations.
            </p>
          </div>

          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl font-semibold">Mocle Jonson</h3>
              <p className="text-sm">General Manager</p>
            </div>
            {/* PDF Download Button */}
            <PDFDownloadLink
              document={<InvoicePDF />}
              fileName="invoice.pdf"
              className="bg-blue-500 text-white font-bold py-2 px-4 rounded"
            >
              {({ loading }) =>
                loading ? "Generating PDF..." : "Download Invoice PDF"
              }
            </PDFDownloadLink>
          </div>
        </div>

        <div className="w-full h-3 bg-[#ED2C15]"></div>
        <div className="w-full h-10 bg-[#112B5A]"></div>
      </div>
    </main>
  );
}

export default Invoice;
