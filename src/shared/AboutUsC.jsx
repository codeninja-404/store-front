import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton"; // Import the Skeleton component
import { GetApiProvider } from "@/context/ApiProvider";
import { PhoneCall } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router-dom";

function AboutUsC() {
  // get about us data
  const { getAboutUsData, isAboutUsDataLoading, getContactInformationData } =
    useContext(GetApiProvider);
  // const formatPhoneNumber = (phoneNumber) => {
  //   if (!phoneNumber) return "";

  //   // Remove non-numeric characters
  //   const cleaned = phoneNumber.replace(/\D/g, "");

  //   // Format as (XXX) XXX-XXXX
  //   return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
  // };
  const formatPhoneNumber = (phoneNumber) => {
    if (!phoneNumber) return "";

    // Remove non-numeric characters except the leading +1
    const cleaned = phoneNumber.replace(/[^\d]/g, "");

    // Ensure the number has at least 11 digits (including the +1)
    if (cleaned.length !== 11 || !cleaned.startsWith("1")) return phoneNumber;

    // Format as +1 (XXX) XXX-XXXX
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(
      7
    )}`;
  };

  return (
    <section className="py-[40px] md:py-[60px] lg:py-[80px]">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* image */}
        {isAboutUsDataLoading ? (
          <Skeleton className="w-full xl:h-full" />
        ) : (
          <img
            className="w-full xl:h-full"
            src={getAboutUsData?.banner_image}
            alt="about us"
          />
        )}

        {/* content */}
        <div>
          {isAboutUsDataLoading ? (
            <Skeleton className="h-8 w-24 mb-4" />
          ) : (
            <h4 className="text-lg font-semibold text-primary">About Us</h4>
          )}

          {isAboutUsDataLoading ? (
            <Skeleton className="h-10 w-56 mb-4" />
          ) : (
            <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
              {getAboutUsData?.title}
            </h1>
          )}

          {isAboutUsDataLoading ? (
            <Skeleton className="h-6 w-full mb-4" />
          ) : (
            <p>{getAboutUsData?.short_description}</p>
          )}

          {/* about info cart */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 my-8">
            {isAboutUsDataLoading ? (
              <>
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </>
            ) : (
              <>
                <div className="text-center bg-white rounded-md p-4 md:p-5 shadow-custom">
                  {/* <span className="font-semibold text-4xl text-orange-600">
                    {getAboutUsData?.years_of_experience}
                  </span>
                  <p className="font-medium">Years Of Experience</p> */}

                  <p className="font-medium">Flexible Storage Solutions</p>
                </div>
                <div className="text-center bg-white rounded-md p-4 md:p-5 shadow-custom">
                  {/* <span className="font-semibold text-4xl text-orange-600">
                    {getAboutUsData?.no_of_clients}
                  </span>
                  <p className="font-medium">Satisfied Clients</p> */}
                  <p className="font-medium">Integrated Selling Platform </p>
                </div>
                <div className="text-center bg-white rounded-md p-4 md:p-5 shadow-custom">
                  {/* <span className="font-semibold text-4xl text-orange-600">
                    {getAboutUsData?.no_of_wirehouse}
                  </span>
                  <p className="font-medium">Warehouse</p> */}
                  <p className="font-medium">Hassle-Free Experience</p>
                </div>
              </>
            )}
          </div>

          {/* btn */}
          <div className="flex items-center gap-6 md:gap-8">
            {isAboutUsDataLoading ? (
              <Skeleton className="h-10 w-36" />
            ) : (
              <Button asChild>
                <Link to="/contact-us">Discover More</Link>
              </Button>
            )}
            <div className="flex items-center gap-2">
              <PhoneCall className="text-orange-600" />
              <div>
                <p>More Information</p>
                {isAboutUsDataLoading ? (
                  <Skeleton className="h-6 w-28" />
                ) : (
                  <span>
                    {formatPhoneNumber(
                      getContactInformationData?.phone_no_first
                    )}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutUsC;
