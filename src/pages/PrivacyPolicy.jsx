import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton from ShadCN
import { useGetPageDataQuery } from "@/services/api/pages/others/othersPagesSlice";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import { useState } from "react";
import { Helmet } from "react-helmet-async";

function PrivacyPolicy() {
  // State to track which section is active
  const [activePage, setActivePage] = useState("terms-and-conditions");

  // Fetch the content based on the active page type
  const {
    data: pageContent,
    isLoading,
    isError,
  } = useGetPageDataQuery(activePage);

  return (
    <>
      <Helmet>
        <title>Storage Room - {activePage.replace("-", " ")}</title>
      </Helmet>
      <Navbar />
      <section className="padding">
        <div className="container grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {/* aside */}
          <aside className="md:col-span-4">
            <div
              onClick={() => setActivePage("terms-and-conditions")}
              className={`cursor-pointer ${
                activePage === "terms-and-conditions" ? "bg-primary/10" : ""
              }`}
            >
              <Separator />
              <h4
                className={`text-lg font-semibold pl-4 py-6 md:py-8 lg:py-10 ${
                  activePage === "terms-and-conditions" ? "text-primary" : ""
                }`}
              >
                Terms and Conditions
              </h4>
              <Separator />
            </div>
            <div
              onClick={() => setActivePage("privacy-policies")}
              className={`cursor-pointer ${
                activePage === "privacy-policies" ? "bg-primary/10" : ""
              }`}
            >
              <Separator />
              <h4
                className={`text-lg font-semibold pl-4 py-6 md:py-8 lg:py-10 ${
                  activePage === "privacy-policies" ? "text-primary" : ""
                }`}
              >
                Privacy Policy
              </h4>
              <Separator />
            </div>
            <div
              onClick={() => setActivePage("privacy-right")}
              className={`cursor-pointer ${
                activePage === "privacy-right" ? "bg-primary/10" : ""
              }`}
            >
              <Separator />
              <h4
                className={`text-lg font-semibold pl-4 py-6 md:py-8 lg:py-10 ${
                  activePage === "privacy-rights" ? "text-primary" : ""
                }`}
              >
                Privacy Rights
              </h4>
              <Separator />
            </div>
            <div
              onClick={() => setActivePage("warranty-policies")}
              className={`cursor-pointer ${
                activePage === "warranty-policies" ? "bg-primary/10" : ""
              }`}
            >
              <Separator />
              <h4
                className={`text-lg font-semibold pl-4 py-6 md:py-8 lg:py-10 ${
                  activePage === "warranty-policy" ? "text-primary" : ""
                }`}
              >
                Warranty Policy
              </h4>
              <Separator />
            </div>
          </aside>

          {/* article */}
          <article className="md:col-span-8 ml-[100px]">
            <h3 className="font-semibold text-xl md:text-2xl mb-6 md:mb-8 capitalize">
              {activePage.replace("-", " ")}
            </h3>
            {/* pages content */}
            <div>
              {isLoading ? (
                // Show skeleton while loading
                <>
                  <Skeleton className="h-6 w-3/4 mb-4" />
                  <Skeleton className="h-6 w-2/4 mb-4" />
                  <Skeleton className="h-6 w-full mb-4" />
                  <Skeleton className="h-6 w-full mb-4" />
                  <Skeleton className="h-6 w-5/6 mb-4" />
                </>
              ) : isError ? (
                <p>Error loading content.</p>
              ) : (
                // Render the content if available
                <p
                  dangerouslySetInnerHTML={{
                    __html: pageContent,
                  }}
                />
              )}
            </div>
          </article>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default PrivacyPolicy;
