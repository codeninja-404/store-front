import dataCenter from "@/assets/icons/data-center.png";
import revenue from "@/assets/icons/revenue.png";
import shipment from "@/assets/icons/shipment.png";
import { Server, Truck, Headset } from "lucide-react";
const oneStopshopData = [
  {
    id: 1,
    icon: <Server size={50} className="text-blue-600" />, // Blue storage icon
    title: "Smart Storage",
    description:
      "Keep your belongings safe with our advanced and secure storage solutions.",
  },
  {
    id: 2,
    icon: <Truck size={50} className="text-blue-600" />, // Blue shipment icon
    title: "Convenient Access",
    description:
      "Easily retrieve your stored items whenever you need them, hassle-free.",
  },
  {
    id: 3,
    icon: <Headset size={50} className="text-blue-600" />, // Blue customer service icon
    title: "Exceptional Customer Service",
    description:
      "Experience top-tier support from our dedicated team, ready to assist you.",
  },
];

function OneStopShop() {
  return (
    <section className="padding">
      <div className="container">
        {/* top */}
        <div className="lg:max-w-[580px]">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
            Your One-Stop Shop
          </h1>
          <p>
            Discover everything you need in one convenient place! From seamless
            storage solutions to top-notch customer service, we provide
            everything you need to keep your belongings safe, organized, and
            easily accessible. Simplify your life with our comprehensive
            services, all designed to meet your unique storage needs.
          </p>
        </div>

        {/* bottom */}
        {/* bottom */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-10 gap-4 md:gap-5">
          {/* content */}
          {oneStopshopData?.map((oneStopShop) => {
            return (
              <div
                key={oneStopShop.id}
                className="flex flex-col items-center text-center rounded-md shadow-custom p-6 lg:p-8 cursor-pointer"
              >
                {/* <img src={oneStopShop.icon} alt={oneStopShop.title} /> */}
                {oneStopShop.icon}
                <h3 className="font-semibold text-xl lg:text-[22px] mt-5 mb-3">
                  {oneStopShop.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OneStopShop;
