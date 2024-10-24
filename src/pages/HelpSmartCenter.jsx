import helpcenterBg from "@/assets/helpcenter-bg.png";
import FeaturedArticles from "@/components/help_center/FeaturedArticles";
import StillNeedHelp from "@/components/help_center/StillNeedHelp";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton
import {
  useGetHelpCenterQuery,
  useGetHelpCenterViewQuery,
} from "@/services/api/pages/helpCenterSlice";
import PagesBanner from "@/shared/PagesBanner";
import { Loader } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useParams } from "react-router-dom";

function HelpSmartCenter() {
  const { id } = useParams();
  const dynamicId = parseInt(id);
  const navigate = useNavigate();

  // help center data get
  const { data: getHelpCenterData, isLoading: isGetHelpCenterLoading } =
    useGetHelpCenterQuery();

  // get help center single view data
  const { data: getHelpCenterViewData, isLoading: isGetHelpCenterViewLoading } =
    useGetHelpCenterViewQuery(dynamicId);

  if (!getHelpCenterViewData?.questions) {
    return null;
  }

  const questionsData = getHelpCenterViewData?.questions;
  const actualQuestionsData = JSON.parse(questionsData);

  const arrayQuestionslist = actualQuestionsData
    ? JSON.parse(actualQuestionsData)
    : null;

  if (!arrayQuestionslist) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Storage Room - Help Smart Center</title>
      </Helmet>
      <PagesBanner
        pagesBg={helpcenterBg}
        pagesLink="We’re Here to Help"
        rootLink="Help Center"
        nestedLink="Smart Center"
      />
      <div className="padding container">
        {isGetHelpCenterViewLoading ? (
          <div className="flex flex-col items-center justify-center mt-12">
            <Loader />
            <span className="text-primary text-sm">Data loading...</span>
          </div>
        ) : (
          <div className="mt-10 grid md:grid-cols-12 gap-4 md:gap-10 lg:gap-[90px]">
            <div className="md:col-span-4">
              {isGetHelpCenterLoading
                ? Array(3)
                    .fill(0)
                    .map((_, index) => (
                      <div key={index} className="mb-4">
                        <Skeleton className="h-6 w-3/4 mb-2" />{" "}
                        {/* Title skeleton */}
                        <Skeleton className="h-4 w-1/2" />{" "}
                        {/* Article count skeleton */}
                      </div>
                    ))
                : getHelpCenterData?.map((storageRoom) => {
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
                        onClick={() => {
                          navigate(`/help-center/${storageRoom?.id}`);
                        }}
                        className={`${
                          dynamicId === storageRoom?.id ? "bg-[#F1F8FE]" : ""
                        } cursor-pointer`}
                      >
                        <Separator />
                        <div className="px-4 py-6">
                          <h3 className="font-semibold text-lg">
                            {storageRoom?.title}
                          </h3>
                          <p className="text-sm">
                            {arrayQuestionslist?.length} Article
                          </p>
                        </div>
                        {arrayQuestionslist?.length === storageRoom?.id && (
                          <Separator />
                        )}
                      </div>
                    );
                  })}
            </div>

            <div className="md:col-span-8">
              {isGetHelpCenterViewLoading ? (
                <div>
                  <Skeleton className="h-8 w-full mb-4" />{" "}
                  {/* Title skeleton */}
                  <Skeleton className="h-4 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-2/3 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ) : (
                <>
                  <h3 className="font-semibold text-2xl md:text-3xl mb-6 md:mb-10 lg:mb-[54px]">
                    {getHelpCenterViewData?.title}
                  </h3>
                  <ul className="space-y-3 md:space-y-5">
                    {arrayQuestionslist?.map((article, ind) => {
                      return (
                        <li key={ind + 1}>
                          <Link to={`/help-center/${dynamicId}/${article}`}>
                            {article}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <FeaturedArticles />
      <StillNeedHelp />
    </>
  );
}

export default HelpSmartCenter;
