import PageTitle from "@/shared/PageTitle";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

// const { Title, Text } = Typography;

const chartData = [
  { user: "Active", userCount: 249, fill: "#137AFD" },
  { user: "Inactive", userCount: 1420, fill: "#89D3FF" },
];

function UserList() {
  const data = {
    labels: chartData.map((item) => item.user),
    datasets: [
      {
        data: chartData.map((item) => item.userCount),
        backgroundColor: chartData.map((item) => item.fill),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    cutout: "70%",
    layout: {
      padding: {
        top: 0,
        bottom: 20,
      },
    },
    plugins: {
      legend: {
        position: "bottom",
        padding: 20,
      },
      displayCounts: {},
    },
  };

  return (
    <div className="rounded-lg border border-gray-200 shadow-md bg-white p-5 h-fit">
      <PageTitle title=" User List" />

      {/* Chart */}
      <div className="mx-auto aspect-square py-14 max-h-[400px] w-full ">
        <Doughnut data={data} options={options} className="mx-auto" />
      </div>
    </div>
  );
}

export default UserList;
