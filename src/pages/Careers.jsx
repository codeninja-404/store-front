import CareersHero from "@/components/careers/CareersHero";
import CoreValues from "@/components/careers/CoreValues";
import PeopleSuperPower from "@/components/careers/PeopleSuperPower";
import StorageRoomSlider from "@/components/careers/StorageRoomSlider";
import Footer from "@/shared/footer/Footer";
import Navbar from "@/shared/header/Navbar";
import { Helmet } from "react-helmet-async";

function Careers() {
  return (
    <>
      <Helmet>
        <title>Storage Room - Careers</title>
      </Helmet>
      <Navbar />
      <CareersHero />
      <StorageRoomSlider />
      {/* <PeopleSuperPower /> */}
      {/* <CoreValues /> */}
      <Footer />
    </>
  );
}

export default Careers;
