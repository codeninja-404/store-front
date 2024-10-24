import { GetApiProvider } from "@/context/ApiProvider";
import { useContext } from "react";
import GetInTouchMap from "./GetInTouchMap";

function GetInTouch() {
  const { lastServicesData } = useContext(GetApiProvider);
  return (
    <div>
      <h4 className="text-lg font-semibold text-primary">Get in Touch</h4>
      <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
        Get Personalized Assistance – Contact Us
      </h1>
      <p className="mb-4">{lastServicesData?.description}</p>

      <GetInTouchMap />
    </div>
  );
}

export default GetInTouch;
