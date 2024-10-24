import useScrollToTop from "@/hooks/useScrollToTop";
import { useGetLogoFaviconQuery } from "@/services/api/siteConfigarationsSlice";
import Clients from "@/shared/Clients";
import MoreSpace from "@/shared/MoreSpace";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import { Helmet } from "react-helmet-async";
import { Outlet } from "react-router-dom";

function RootLayout() {
  useScrollToTop();
  const { data: logoData, isLoading: isFetching } = useGetLogoFaviconQuery();

  const fallbackFavicon = "/icon.png";

  return (
    <>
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
      <Navbar />
      <Outlet />
      <Clients />
      <MoreSpace />
      <Footer />
    </>
  );
}

export default RootLayout;
