import storage1 from "@/assets/storages/storage-1.png";
import storage2 from "@/assets/storages/storage-2.png";
import storage3 from "@/assets/storages/storage-3.png";
import { Button } from "../ui/button";

// flexible storages data
const flexibleStorages = [
  {
    id: 1,
    img: storage1,
    title: "Low monthly rate",
    description:
      "Answer a few questions and we’ll get you a customized quote in under 2 minutes.",
  },
  {
    id: 2,
    img: storage2,
    title: "Customize your move-in",
    description:
      "Our storage units are equipped with the latest security systems.",
  },
  {
    id: 3,
    img: storage3,
    title: "Flexible Storage Options",
    description:
      "Access your storage unit at any time with our flexible 24/7 service.",
  },
];

function FlexibleStorage() {
  return (
    <section className="mt-10 md:mt-[60px] lg:mt-[80px] py-[40px] md:py-[60px] lg:py-[80px] bg-[#F2F9FF]">
      <div className="container">
        <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground text-center max-w-2xl mx-auto ">
          The most flexible & affordable storage
        </h1>

        {/* flexible storages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-[35px] md:my-[45px] lg:my-[70px]">
          {flexibleStorages?.map((flexibleStorage) => {
            return (
              <div
                key={flexibleStorage.id}
                className="rounded-md p-4 bg-white pb-8 my-transition hover:shadow-custom hover:cursor-pointer group"
              >
                <img
                  className="w-full h-[345px] md:h-[250px] object-cover"
                  src={flexibleStorage.img}
                  alt={flexibleStorage.title}
                />

                <div className="mt-6 text-center md:text-left">
                  <h3 className="font-semibold text-xl md:text-2xl text-secondary-foreground my-transition group-hover:text-primary">
                    {flexibleStorage.title}
                  </h3>
                  <p className="text-sm">{flexibleStorage.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Button>Get Started</Button>
        </div>
      </div>
    </section>
  );
}

export default FlexibleStorage;
