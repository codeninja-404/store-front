import certificateCheckIcon from "@/assets/icons/certificate-check.svg";
import { Skeleton } from "@/components/ui/skeleton";

function OurService({ lastServicesData, isLoading }) {
  if (!lastServicesData?.checklist) {
    return null;
  }

  const checklistData = lastServicesData?.checklist;

  const actualChecklistData = JSON.parse(checklistData);

  const arrayChecklist = actualChecklistData
    ? JSON.parse(actualChecklistData)
    : null;

  if (!arrayChecklist) {
    return null;
  }


  
  return (
    <section className="py-[40px] md:py-[60px] lg:py-[80px]">
      <div className="container grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 lg:gap-16">
        {/* content */}
        <div>
          {isLoading ? (
            <>
              <Skeleton className="h-6 w-1/4 mb-2" />
              <Skeleton className="h-10 w-3/4 mb-4" />
              <Skeleton className="h-6 w-full mb-4" />
              <Skeleton className="h-6 w-5/6 mb-4" />
              <ul className="space-y-5 md:space-y-7 lg:space-y-9 mt-8 lg:mt-12">
                <li className="flex items-center gap-4">
                  <Skeleton className="size-10 rounded-full" />
                  <Skeleton className="h-6 w-5/6" />
                </li>
              </ul>
            </>
          ) : (
            <>
              <h4 className="text-lg font-semibold text-primary">Service</h4>
              <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
                {lastServicesData?.title}
              </h1>
              <p>{lastServicesData?.description}</p>

              {/* about info cart */}
              <ul className="space-y-5 md:space-y-7 lg:space-y-9 mt-8 lg:mt-12">
                {Array.isArray(arrayChecklist)
                  ? arrayChecklist?.map((checklist, ind) => {
                      return (
                        <li key={ind} className="flex gap-2 items-center">
                          <img
                            className="size-10 object-cover"
                            src={certificateCheckIcon}
                            alt="check"
                          />
                          <p className="font-medium text-[#414149] text-xl">
                            {checklist}
                          </p>
                        </li>
                      );
                    })
                  : null}
              </ul>
            </>
          )}
        </div>

        {/* image */}
        {isLoading ? (
          <Skeleton className="w-full h-[300px] lg:h-[400px]" />
        ) : (
          <img
            className="w-full  md:hidden lg:inline-block"
            src={lastServicesData?.img_url}
            alt="about us"
          />
        )}
      </div>
    </section>
  );
}

export default OurService;
