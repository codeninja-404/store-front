import { GetApiProvider } from "@/context/ApiProvider";
import { useContext } from "react";

function ChooseUs() {
  // get services or service types data
  const { lastServicesData, serviceTypesData } = useContext(GetApiProvider);

  return (
    <section>
      <div className="container">
        {/* top */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
          <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
            Enabled by Technology, Driven by a Passion For Service
          </h1>
          <p>{lastServicesData?.exceptional_description}</p>
        </div>

        {/* bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-7 mt-10 gap-4 md:gap-5 items-center">
          {/* content */}
          <div className="lg:col-span-3 space-y-8">
            {serviceTypesData?.map((chooseUs) => {
              return (
                <div
                  key={chooseUs.id}
                  className="flex items-center gap-4 md:gap-5"
                >
                  <div className="min-w-[90px] min-h-[90px] rounded-full bg-[#122B59] flex justify-center items-center text-center">
                    <img
                      className="max-w-[55px]"
                      src={chooseUs.img_url}
                      alt={chooseUs.title}
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl lg:text-[22px]">
                      {chooseUs.title}
                    </h3>
                    <p className="text-sm">{chooseUs.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
          {/* image */}
          <img
            className="lg:col-span-4 w-full max-h-[500px] h-auto"
            src={lastServicesData?.img_url}
            alt="choose us"
          />
        </div>
      </div>
    </section>
  );
}

export default ChooseUs;
