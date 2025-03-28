import heroStorageHoverBg from "@/assets/hero-storage-hover-bg.png";
import customizationScalability from "@/assets/icons/customization-scalability.svg";
import storageFacilities from "@/assets/icons/storage-facilities.svg";
import storageSolutions from "@/assets/icons/storage-solutions.svg";

function HeroStorage() {
  return (
    <section className="md:-mt-[70px] lg:-mt-[80px]">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 text-white">
        <div className="bg-[#144694] p-10 flex flex-col md:flex-row items-center gap-4 my-transition hover:bg-[#144694]/80 hover:cursor-pointer text-center md:text-left">
          <img
            src={storageFacilities}
            alt="storageFacilities"
            className="md:max-w-[60px] lg:max-w-[70px]"
          />
          <h3 className="font-bold text-2xl ">On-Demand Storage</h3>
        </div>
        <div className="bg-[#144694] p-10 flex flex-col md:flex-row items-center gap-4 my-transition hover:bg-[#144694]/80 hover:cursor-pointer text-center md:text-left">
          <img
            src={storageSolutions}
            alt="storageSolutions"
            className="md:max-w-[60px] lg:max-w-[70px]"
          />
          <h3 className="font-bold text-2xl ">Sell Your Unwanted Items</h3>
        </div>
        <div
          // style={{
          //   backgroundImage: `url(${heroStorageHoverBg})`,
          //   backgroundRepeat: "no-repeat",
          //   backgroundSize: "cover",
          //   backgroundPosition: "center",
          // }}
          className=" bg-[#144694] p-10 flex flex-col md:flex-row items-center gap-4 my-transition hover:bg-[#144694]/80 hover:cursor-pointer text-center md:text-left"
        >
          <img
            src={customizationScalability}
            alt="customizationScalability"
            className="md:max-w-[60px] lg:max-w-[70px]"
          />
          <h3 className="font-bold text-2xl ">Customizable Solutions</h3>
        </div>
      </div>
    </section>
  );
}

export default HeroStorage;
