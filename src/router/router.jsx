import ProtectedRouter from "@/layout/ProtectedRouter";
import RootLayout from "@/layout/RootLayout";
import AboutUs from "@/pages/AboutUs";
import Blog from "@/pages/Blog";
import BlogDetails from "@/pages/BlogDetails";
import Careers from "@/pages/Careers";
import Cart from "@/pages/Cart";
import Company from "@/pages/Company";
import ContactUs from "@/pages/ContactUs";
import DashboardPage from "@/pages/dashboard/DashboardPage";
import ForgotPassword from "@/pages/dashboard/ForgotPassword";
import MyBookingsPage from "@/pages/dashboard/MyBookingsPage";
import MyReviewsPage from "@/pages/dashboard/MyReviewPage";
import Profile from "@/pages/dashboard/Profile";
import TicketsPage from "@/pages/dashboard/TicketsPage";
import UserInvoice from "@/pages/dashboard/UserInvoice";
import Error from "@/pages/Error";
import HelpCenter from "@/pages/HelpCenter";
import HelpCenterSingle from "@/pages/HelpCenterSingle";
import HelpSmartCenter from "@/pages/HelpSmartCenter";
import Home from "@/pages/Home";
import LandingPage from "@/pages/LandingPage";
import Location from "@/pages/Location";
import Login from "@/pages/Login";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Service from "@/pages/Service";
import SignUp from "@/pages/SignUp";
import StorageCollection from "@/pages/StorageCollection";
import { createBrowserRouter } from "react-router-dom";
import ProtectedRootRouter from "../layout/ProtectedRootRouter";
import ItemsPage from "@/pages/dashboard/ItemsPage";
export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <Error />,
    children: [
      { index: true, element: <Home /> },
      { path: "/service", element: <Service /> },
      { path: "/about-us", element: <AboutUs /> },
      { path: "/contact-us", element: <ContactUs /> },
      { path: "/location", element: <Location /> },
      { path: "/help-center", element: <HelpCenter /> },
      { path: "/help-center/:id", element: <HelpSmartCenter /> },
      { path: "/help-center/:id/:articleid", element: <HelpCenterSingle /> },
    ],
  },
  {
    path: "/dashboard",
    element: <ProtectedRouter />,
    errorElement: <Error />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "tickets", element: <TicketsPage /> },
      { path: "my-booking", element: <MyBookingsPage /> },
      { path: "my-items", element: <ItemsPage /> },
      { path: "my-reviews", element: <MyReviewsPage /> },
      { path: "invoices", element: <UserInvoice /> },
      { path: "profile", element: <Profile /> },
    ],
  },
  // { path: "/blog", element: <Blog /> },
  { path: "/blog/:id", element: <BlogDetails /> },
  { path: "/cart", element: <Cart /> },
  { path: "/storage-collection", element: <StorageCollection /> },
  { path: "/company", element: <Company /> },
  { path: "/careers", element: <Careers /> },
  { path: "/privacy-policy", element: <PrivacyPolicy /> },
  {
    path: "/login",
    element: <Login />,
  },
  // {
  //   path: "/landing",
  //   element: <LandingPage />,
  // },
  {
    path: "/signup",
    element: <SignUp />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
]);
