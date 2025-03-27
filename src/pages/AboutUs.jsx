import aboutusBg from "@/assets/aboutus-bg.png";
import StorageServiceCounter from "@/components/about_us/StorageServiceCounter";
import { GetApiProvider } from "@/context/ApiProvider";
import AboutUsC from "@/shared/AboutUsC";
import CommonChooseUs from "@/shared/CommonChooseUs";
import FAQs from "@/shared/FAQs";
import PagesBanner from "@/shared/PagesBanner";
import { useContext } from "react";
import { Helmet } from "react-helmet-async";

function AboutUs() {
  // get service types data
  const {
    lastServicesData,
    serviceTypesData,
    isServiceTypesDataLoading,
    getAboutUsData,
  } = useContext(GetApiProvider);

  return (
    <>
      <Helmet>
        <title>Storage Room - About Us</title>
      </Helmet>
      <PagesBanner pagesBg={aboutusBg} pagesLink="About Us" />
      <div className="py-[40px] md:py-[60px] lg:py-[80px]">
        <CommonChooseUs
          title="Storage Service Company"
          description={lastServicesData?.exceptional_description}
          data={serviceTypesData}
          rootCls="lg:grid-cols-3"
          childCls="lg:col-span-2"
          isLoading={isServiceTypesDataLoading}
        >
          {/* <div className="mt-6 md:mt-8 lg:mt-12 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <h4 className="text-lg font-medium">
                {getAboutUsData?.ceo_name}
              </h4>
              <span className="text-primary ">
                {getAboutUsData?.designation}
              </span>
            </div>
            <img
              className="max-w-[150px]"
              src={getAboutUsData?.ceo_signature}
              alt="signature"
            />
          </div> */}
          <div className="mt-6 md:mt-8 lg:mt-12 flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <div className="flex flex-col  text-center md:text-left">
              <img
                className="w-32 h-32 rounded-full object-cover"
                src="/g1.png"
                alt="Armando Gutierrez"
              />
              <h4 className="text-lg font-medium mt-4">Armando Gutierrez</h4>
              <span className="text-primary">Co-Founder</span>
              <p className="mt-2 text-sm">
                Gutierrez is a seasoned real estate investor and developer with
                over 20 years of experience, including developing a wide range
                of commercial projects.
              </p>
              <p className="mt-2 text-sm">
                Graduate of Harvard University, Masters, Extension School
              </p>
              <p className="text-sm">
                Graduate of University of Miami, Masters in Public
                Administration
              </p>
              <p className="text-sm">
                Wharton School of Business, Executive Education Essentials of
                Management
              </p>
            </div>

            {/* Toby Marvel */}
            <div className="flex flex-col  text-center md:text-left">
              <img
                className="w-32 h-32 rounded-full object-cover"
                src="/g2.png"
                alt="Toby Marvel"
              />
              <h4 className="text-lg font-medium mt-4">Toby Marvel</h4>
              <span className="text-primary">Co-Founder</span>
              <p className="mt-2 text-sm">
                Management consultant specializing in enterprise-level financial
                management.
              </p>
              <p className="mt-2 text-sm">
                MBA - Georgetown University, Finance
              </p>
            </div>
          </div>
        </CommonChooseUs>
      </div>
      <AboutUsC />
      {/* <StorageServiceCounter /> */}
      <FAQs />
    </>
  );
}

export default AboutUs;
