import Calendar from "@/components/dashboard/Calendar";
import RecentBookings from "@/components/dashboard/RecentBookings";
import StorageBookings from "@/components/dashboard/StorageBookings";
import UserList from "@/components/dashboard/UserList";
import { Helmet } from "react-helmet-async";

function Dashboard() {
  return (
    <>
      <Helmet>
        <title>Storage Room - Dashboard</title>
      </Helmet>
      <div className="lg:mr-10 space-y-5">
        <RecentBookings />
        <StorageBookings />

        {/* user list popular service */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 pb-5 md:pb-0">
          <UserList />

          <Calendar />
        </section>
      </div>
    </>
  );
}

export default Dashboard;
