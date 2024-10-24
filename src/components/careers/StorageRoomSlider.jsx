import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useGetStorageRoomSliderQuery } from "@/services/api/pages/storageRoomSliderSlice";

import Autoplay from "embla-carousel-autoplay";
import { Skeleton } from "../ui/skeleton";

function StorageRoomSlider() {
  const { data: getStorageSliderData, isLoading } =
    useGetStorageRoomSliderQuery();

  return (
    <section className="bg-[#F2F9FF] padding">
      <h1 className="text-3xl md:text-4xl lg:text-[56px] lg:leading-[64px] font-bold text-center">
        Life at Storage Room
      </h1>
      <div className="mt-6 md:mt-8 lg:mt-10">
        {isLoading ? ( // Use Skeleton while loading
          <div className="flex flex-col items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
              {[...Array(3)].map((_, index) => (
                <Skeleton
                  key={index}
                  className="rounded-lg h-[200px] md:h-[300px] lg:h-[400px]"
                />
              ))}
            </div>
          </div>
        ) : (
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 2000,
              }),
            ]}
            className="relative"
          >
            <CarouselContent>
              {getStorageSliderData?.map((slide) => (
                <CarouselItem
                  key={slide.id}
                  className="md:basis-1/2 lg:basis-1/3 lg:min-w-[800px] rounded-xl overflow-hidden"
                >
                  <img
                    className="w-full object-cover rounded-2xl h-[350px] md:h-[400px] lg:h-[500px]"
                    src={slide.img_url}
                    alt={slide.id}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-between items-center ">
              <CarouselPrevious className="bg-primary text-white rounded-sm my-transition hover:bg-primary/80 absolute top-1/2 -translate-y-1/2 left-5 md:left-8 lg:left-20 z-50 " />
              <CarouselNext className="bg-primary text-white rounded-sm my-transition hover:bg-primary/80 absolute top-1/2 -translate-y-1/2 right-5 md:right-8 lg:right-20 z-50 " />
            </div>
          </Carousel>
        )}
      </div>
    </section>
  );
}

export default StorageRoomSlider;
