import serviceBg from "@/assets/service-bg.png";
import OurService from "@/components/service/OurService";
import { GetApiProvider } from "@/context/ApiProvider";
import CommonChooseUs from "@/shared/CommonChooseUs";
import FAQs from "@/shared/FAQs";
import PagesBanner from "@/shared/PagesBanner";
import { useContext } from "react";
import { Helmet } from "react-helmet-async";

function Service() {
  // get service types data
  const {
    lastServicesData,
    isServicesDataLoading,
    serviceTypesData,
    isServiceTypesDataLoading,
  } = useContext(GetApiProvider);

  return (
    <>
      <Helmet>
        <title>Storage Room - Service</title>
      </Helmet>
      <PagesBanner pagesBg={serviceBg} pagesLink="Service" />
      <OurService
        lastServicesData={lastServicesData}
        isLoading={isServicesDataLoading}
      />
      <CommonChooseUs
        title="Enabled by Technology, Driven by a Passion For Service"
        description={lastServicesData?.exceptional_description}
        data={serviceTypesData}
        isLoading={isServiceTypesDataLoading}
      />
      <FAQs />
    </>
  );
}

export default Service;
