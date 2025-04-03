import { Button } from "@/components/ui/button";
import {
  useAdminLogoutMutation,
  useLazyGetUserDataQuery,
} from "@/services/api/auth/authApiSlice"; // Import useAdminLogoutMutation
import { useGetLogoFaviconQuery } from "@/services/api/siteConfigarationsSlice";
import { storeAuthData, storeLogout } from "@/services/feature/authSlice";
import {
  Book,
  ChevronLeft,
  ChevronRight,
  FileText,
  LayoutDashboard,
  Menu,
  Star,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

const DashboardLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userProfile = useSelector((state) => state.auth.profile); // Get user profile from Redux
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { data: logoData, isLoading: isFetching } = useGetLogoFaviconQuery();

  const [getUserProfile, { data: profileData, isLoading, isError }] =
    useLazyGetUserDataQuery(); // Use lazy query for manual triggering

  // Use mutation for admin logout
  const [adminLogout, { isLoading: isLoggingOut }] = useAdminLogoutMutation();

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await getUserProfile(); // Trigger the lazy query
        if (response?.data) {
          const profile = response.data; // Adjust depending on your API response structure
          // Dispatch profile data to Redux store
          dispatch(
            storeAuthData({
              profile: {
                name: profile.name || null,
                email: profile.email || null,
                phone: profile.phone || null,
                image: profile.image || null,
              },
            })
          );
        }
      } catch (err) {
        console.error("Failed to fetch user profile:", err);
      }
    };

    fetchUserProfile();
  }, [dispatch, getUserProfile]);

  // Handle logout click
  const handleLogout = async () => {
    try {
      await adminLogout(); // Call logout mutation
      // After logout, navigate to the login page
      dispatch(storeLogout());
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const fallbackFavicon = "/icon.png";
  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      link: "/dashboard/dashboard",
    },
    {
      label: "My Items",
      icon: Book,
      link: "/dashboard/my-items",
    },
    {
      label: "My Bookings",
      icon: Book,
      link: "/dashboard/my-booking",
    },
    {
      label: "Help Tickets",
      icon: Star,
      link: "/dashboard/tickets",
    },
    {
      label: "Invoices",
      icon: FileText,
      link: "/dashboard/invoices",
    },
    {
      label: "Profile",
      icon: User,
      link: "/dashboard/profile",
    },
  ];

  return (
    <div className="h-screen overflow-hidden">
      <Helmet>
        <link
          rel="icon"
          href={
            !isFetching && logoData?.favicon
              ? logoData.favicon
              : fallbackFavicon
          }
        />
      </Helmet>

      {/* Mobile Menu Button - Only visible on small screens */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={toggleMobileMenu}
          className={`${
            isMobileMenuOpen ? "hidden" : "block p-2"
          } rounded-lg bg-white shadow-lg`}
        >
          {!isMobileMenuOpen && <Menu className="h-6 w-6" />}
        </button>
      </div>
      <div className="lg:hidden fixed top-4 left-48 z-50">
        <button
          onClick={toggleMobileMenu}
          className={`${
            !isMobileMenuOpen ? "hidden" : "block p-2"
          } rounded-lg bg-white shadow-lg`}
        >
          {isMobileMenuOpen && <X className="h-6 w-6" />}
        </button>
      </div>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          className={`
            fixed lg:static
            ${isCollapsed ? "w-20" : "w-64"}
            ${
              isMobileMenuOpen
                ? "translate-x-0"
                : "-translate-x-full lg:translate-x-0"
            }
            transition-all duration-300
            bg-[#144594]
            text-primary
            min-h-screen
            z-40
          `}
        >
          {/* Sidebar Header */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-white">
            <Link to="/">
              <div className="w-full my-4 invert">
                {isCollapsed ? (
                  <img src={logoData?.favicon} className="size-10" alt="" />
                ) : (
                  <img src={logoData?.logo} alt="" className="w-44" />
                )}
              </div>
            </Link>
            <button
              onClick={toggleSidebar}
              className="p-2 border-gray-100 border-2 rounded-full hover:bg-my-primary bg-white hover:text-white absolute -right-5 hidden lg:block"
            >
              {isCollapsed ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Sidebar Content */}
          <nav className={`${isCollapsed ? "" : "w-64"} p-4`}>
            <div className="space-y-2">
              {menuItems.map((item, index) => {
                const IconComponent = item.icon; // Extract the icon component

                return (
                  <NavLink
                    key={index}
                    to={item.link}
                    className={({ isActive }) =>
                      `flex items-center space-x-2 p-2 rounded-lg  ${
                        isActive
                          ? "bg-white text-my-primary font-semibold"
                          : "hover:bg-white/20 text-white"
                      }`
                    }
                  >
                    <IconComponent
                      className={`${
                        isCollapsed ? "h-5 w-5 mx-auto" : "h-5 w-5"
                      }`}
                    />
                    {!isCollapsed && <span>{item.label}</span>}{" "}
                    {/* Dynamic Label */}
                  </NavLink>
                );
              })}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main
          className={`
          flex-1
          transition-all
          duration-300
          flex flex-col
          bg-gray-100  
          overflow-y-auto
          h-screen
        `}
        >
          {/* Navbar */}
          <nav className="h-16 bg-white shadow-sm px-4 flex items-center justify-end border-b-2 border-gray-400">
            {/* Show user profile image */}
            <Link to="/dashboard/profile" className="flex items-center">
              {userProfile?.image ? (
                <img
                  src={userProfile.image}
                  alt="User Profile"
                  className="w-10 h-10 rounded-full mr-2"
                />
              ) : (
                <div className="w-10 h-10 bg-gray-300 rounded-full mr-2"></div>
              )}
            </Link>
            {/* Logout button */}
            <Button onClick={handleLogout} disabled={isLoggingOut}>
              {isLoggingOut ? "Logging out..." : "Logout"}
            </Button>
          </nav>

          {/* Content Area */}
          <div className="flex-1 bg-background p-4 md:p-6 overflow-y-auto">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleMobileMenu}
        />
      )}
    </div>
  );
};

export default DashboardLayout;
