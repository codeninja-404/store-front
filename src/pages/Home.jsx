import PeopleSuperPower from "@/components/careers/PeopleSuperPower";
import Hero from "@/components/home/Hero";
import HeroStorage from "@/components/home/HeroStorage";
import OurService from "@/components/service/OurService";
import { GetApiProvider } from "@/context/ApiProvider";

import AboutUsC from "@/shared/AboutUsC";
import CommonChooseUs from "@/shared/CommonChooseUs";
import FAQs from "@/shared/FAQs";
import { useContext } from "react";
import { Helmet } from "react-helmet-async";

function Home() {
  // get services or service types data
  const {
    lastServicesData,
    isServicesDataLoading,
    serviceTypesData,
    isServiceTypesDataLoading,
  } = useContext(GetApiProvider);

  // Dependency array
  return (
    <>
      {/* title */}
      <Helmet>
        <title>Storage Room - Home</title>
      </Helmet>
      <Hero />
      <HeroStorage />
      <AboutUsC />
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
      {/* <ChooseUs /> */}
      <FAQs />
      {/* <PeopleSuperPower /> */}
    </>
  );
}

export default Home;
