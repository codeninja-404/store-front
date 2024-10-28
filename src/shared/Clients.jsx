import clientSayBg from "@/assets/client-say-bg.png";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetReviewsQuery } from "@/services/api/pages/reviewsSlice";

// rating
const Rating = ({ rating }) => {
  const maxRating = 5;

  return (
    <div className="flex items-center gap-1">
      {[...Array(rating)].map((_, index) => (
        <svg
          key={index}
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.22303 0.665992C7.32551 0.419604 7.67454 0.419604 7.77702 0.665992L9.41343 4.60039C9.45663 4.70426 9.55432 4.77523 9.66645 4.78422L13.914 5.12475C14.18 5.14607 14.2878 5.47802 14.0852 5.65162L10.849 8.42374C10.7636 8.49692 10.7263 8.61176 10.7524 8.72118L11.7411 12.866C11.803 13.1256 11.5206 13.3308 11.2929 13.1917L7.6564 10.9705C7.5604 10.9119 7.43965 10.9119 7.34365 10.9705L3.70718 13.1917C3.47945 13.3308 3.19708 13.1256 3.25899 12.866L4.24769 8.72118C4.2738 8.61176 4.23648 8.49692 4.15105 8.42374L0.914889 5.65162C0.712228 5.47802 0.820086 5.14607 1.08608 5.12475L5.3336 4.78422C5.44573 4.77523 5.54342 4.70426 5.58662 4.60039L7.22303 0.665992Z"
            fill="#FACC15"
            stroke="#FACC15"
          />
        </svg>
      ))}

      {[...Array(maxRating - rating)].map((_, index) => (
        <svg
          key={index + rating}
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.22303 0.665992C7.32551 0.419604 7.67454 0.419604 7.77702 0.665992L9.41343 4.60039C9.45663 4.70426 9.55432 4.77523 9.66645 4.78422L13.914 5.12475C14.18 5.14607 14.2878 5.47802 14.0852 5.65162L10.849 8.42374C10.7636 8.49692 10.7263 8.61176 10.7524 8.72118L11.7411 12.866C11.803 13.1256 11.5206 13.3308 11.2929 13.1917L7.6564 10.9705C7.5604 10.9119 7.43965 10.9119 7.34365 10.9705L3.70718 13.1917C3.47945 13.3308 3.19708 13.1256 3.25899 12.866L4.24769 8.72118C4.2738 8.61176 4.23648 8.49692 4.15105 8.42374L0.914889 5.65162C0.712228 5.47802 0.820086 5.14607 1.08608 5.12475L5.3336 4.78422C5.44573 4.77523 5.54342 4.70426 5.58662 4.60039L7.22303 0.665992Z"
            fill="#18181B"
            stroke="#18181B"
          />
        </svg>
      ))}
    </div>
  );
};

function Clients() {
  // get reviews data
  const { data: getReviewsData, isLoading: isFetching } = useGetReviewsQuery();

  return (
    <section
      style={{
        backgroundImage: `url(${clientSayBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="py-[40px] md:py-[60px] lg:py-[80px]"
    >
      {/* clients says reviews data */}
      <div className="container">
        {/* <h5 className="md:text-lg font-semibold text-muted-foreground text-center max-w-2xl mx-auto mb-4">
          2,157 people have said how good Rareblocks
        </h5>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground text-center max-w-2xl mx-auto">
          Our happy clients say about us
        </h1> */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-[35px] md:mt-[45px] lg:mt-[70px]">
          {isFetching
            ? Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="flex flex-col space-y-3">
                  <Skeleton className="h-[200px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              ))
            : // Map through the actual data when it's available
              getReviewsData?.data?.map((clientSay) => {
                const { name, profession, rating, detail_review, img_url } =
                  clientSay;
                return (
                  <div
                    key={clientSay.id}
                    className="rounded-md p-4 bg-white pb-8 my-transition hover:shadow-custom hover:cursor-pointer"
                  >
                    <div className="flex items-center gap-1">
                      <Rating rating={rating} />
                    </div>
                    <p
                      className="text-lg my-4 md:my-6 lg:my-8"
                      dangerouslySetInnerHTML={{
                        __html: detail_review,
                      }}
                    />
                    <div className="flex items-center gap-3">
                      <img
                        className="size-[45px] object-cover rounded-full"
                        src={img_url}
                        alt={name}
                      />
                      <div>
                        <h5 className="font-bold text-secondary-foreground">
                          {name}
                        </h5>
                        <p className="text-sm">{profession}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}

export default Clients;
