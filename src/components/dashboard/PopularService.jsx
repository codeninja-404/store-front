import CustomTable from "../table/CustomTable";
import { Label } from "../ui/label";

const popularServicesData = [
  {
    id: 1,
    serviceName: "Small Room Storage",
    serviceType: "Short-Term",
    location: "New York",
    status: 1,
  },
  {
    id: 2,
    serviceName: "Large Room Storage",
    serviceType: "Long-Term",
    location: "Los Angeles",
    status: 1,
  },
  {
    id: 3,
    serviceName: "Climate-Controlled Storage",
    serviceType: "Short-Term",
    location: "Chicago",
    status: 0,
  },
  {
    id: 4,
    serviceName: "Outdoor Storage",
    serviceType: "Seasonal",
    location: "Miami",
    status: 1,
  },
  {
    id: 5,
    serviceName: "Vehicle Storage",
    serviceType: "Long-Term",
    location: "Houston",
    status: 0,
  },
  {
    id: 6,
    serviceName: "Document Storage",
    serviceType: "Short-Term",
    location: "San Francisco",
    status: 1,
  },
];

const columns = [
  {
    title: "Service Name",
    dataIndex: "serviceName",
    key: "serviceName",
  },
  {
    title: "Service Type",
    dataIndex: "serviceType",
    key: "serviceType",
  },
  {
    title: "Location",
    dataIndex: "location",
    key: "location",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (status) => (
      <Label
        className={`!bg-transparent !border-none !rounded-none !font-medium ${
          status ? "text-green-500" : "text-red-500"
        }`}
      >
        {status ? "Active" : "Inactive"}
      </Label>
    ),
  },
];

function PopularService() {
  return (
    <div className="lg:col-span-2 bg-white rounded-md ">
      <h2 className="text-2xl font-bold mb-4 lg:mb-6">Popular Service</h2>
      {/* Reusable Custom Table */}
      <CustomTable
        columns={columns}
        data={popularServicesData}
        rowKey="id"
        isPagination={true}
      />
      {/* <CustomTable
        columns={columns}
        data={recentBookingsData}
        rowKey="id"
        isPagination={true}
      /> */}
    </div>
  );
}

export default PopularService;
