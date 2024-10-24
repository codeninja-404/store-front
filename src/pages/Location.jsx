import locationBg from "@/assets/contactus-bg.png";
import GetInTouchMap from "@/components/contact_us/GetInTouchMap";
import OneStopShop from "@/components/location/OneStopShop";
import OurStorageLocations from "@/components/location/OurStorageLocations";
import PagesBanner from "@/shared/PagesBanner";
import { Helmet } from "react-helmet-async";

function Location() {
  return (
    <>
      <Helmet>
        <title>Storage Room - Location</title>
      </Helmet>
      <PagesBanner pagesBg={locationBg} pagesLink="Location" />
      <OneStopShop />
      <section className="bg-[#F2F9FF] padding">
        <div className="container">
          <GetInTouchMap />
        </div>
      </section>

      <OurStorageLocations />
    </>
  );
}

export default Location;
