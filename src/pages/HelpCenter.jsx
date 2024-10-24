import helpcenterBg from "@/assets/helpcenter-bg.png";
import FeaturedArticles from "@/components/help_center/FeaturedArticles";
import StillNeedHelp from "@/components/help_center/StillNeedHelp";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton
import { GetApiProvider } from "@/context/ApiProvider";
import { useGetHelpCenterQuery } from "@/services/api/pages/helpCenterSlice";
import PagesBanner from "@/shared/PagesBanner";
import { ChevronRight, ChevronsRight } from "lucide-react";
import { useContext } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

function HelpCenter() {
  // help center data get
  const { data: getHelpCenterData, isLoading } = useGetHelpCenterQuery();

  const { lastServicesData } = useContext(GetApiProvider);

  return (
    <>
      <Helmet>
        <title>Storage Room - Help Center</title>
      </Helmet>
      <PagesBanner pagesBg={helpcenterBg} pagesLink="Help Center" />
      <div className="padding container">
        <div
          className={`grid grid-cols-1 lg:grid-cols-3 gap-4 items-center lg:mr-[100px]`}
        >
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground mb-4">
            {/* Storage Service Company */}
            {lastServicesData?.title}
          </h1>
          <p className="lg:col-span-2">{lastServicesData?.description}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {isLoading
            ? // Render Skeleton while loading
              Array(3)
                .fill(0)
                .map((_, index) => (
                  <div
                    key={index}
                    className="p-4 md:p-5 rounded-md bg-white shadow-custom"
                  >
                    <Skeleton className="w-full h-[350px] max-h-[350px] mb-5 rounded-tr-2xl rounded-tl-2xl" />
                    <Skeleton className="h-8 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2 mb-5" />
                    <ul className="mb-5">
                      <li className="flex justify-between items-center py-3">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-6" />
                      </li>
                      <Separator />
                      <li className="flex justify-between items-center py-3">
                        <Skeleton className="h-4 w-3/4" />
                        <Skeleton className="h-4 w-6" />
                      </li>
                    </ul>
                    <Skeleton className="h-6 w-24" />
                  </div>
                ))
            : // Render actual data when not loading
              getHelpCenterData?.map((storageRoom) => {
                const questionsData = storageRoom?.questions;
                const actualQuestionsData = JSON.parse(questionsData);

                const arrayQuestionslist = actualQuestionsData
                  ? JSON.parse(actualQuestionsData)
                  : null;

                if (!arrayQuestionslist) {
                  return null;
                }

                return (
                  <div
                    key={storageRoom.id}
                    className="p-4 md:p-5 rounded-md bg-white shadow-custom"
                  >
                    <img
                      className="w-full h-[350px] max-h-[350px] object-cover mb-5 rounded-tr-2xl rounded-tl-2xl"
                      src={storageRoom.img_url}
                      alt={storageRoom.title}
                    />
                    <h3 className="font-semibold text-2xl md:text-3xl">
                      {storageRoom.title}
                    </h3>
                    <p className="text-sm">
                      {arrayQuestionslist?.length} Article
                    </p>

                    <ul className="mb-5">
                      {Array.isArray(arrayQuestionslist)
                        ? arrayQuestionslist?.map((questions, ind) => {
                            return (
                              <div key={ind}>
                                <li className="flex justify-between items-center py-3">
                                  <p>{questions}</p>
                                  <button>
                                    <ChevronRight />
                                  </button>
                                </li>
                                {arrayQuestionslist?.length !== ind + 1 && (
                                  <Separator />
                                )}
                              </div>
                            );
                          })
                        : null}
                    </ul>
                    <Link to={`/help-center/${storageRoom.id}`}>
                      <button className="text-primary font-semibold flex items-center gap-2">
                        <ChevronsRight /> See All
                      </button>
                    </Link>
                  </div>
                );
              })}
        </div>
      </div>

      <FeaturedArticles />
      <StillNeedHelp />
    </>
  );
}

export default HelpCenter;
