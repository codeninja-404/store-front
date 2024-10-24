import helpcenterBg from "@/assets/helpcenter-bg.png";
import { Skeleton } from "@/components/ui/skeleton"; // Import Skeleton
import { useGetHelpCenterQuery } from "@/services/api/pages/helpCenterSlice";
import PagesBanner from "@/shared/PagesBanner";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";

function HelpCenterSingle() {
  const { id } = useParams();
  const dynamicId = parseInt(id);

  // State to track the selected question (set default to 0 for initial display)
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);

  // help center data get
  const { data: getHelpCenterData, isLoading: isGetHelpCenterLoading } =
    useGetHelpCenterQuery();

  // find single data
  const findArticleSingleData = getHelpCenterData?.find((data) => {
    return data.id === dynamicId;
  });

  // Handle right-side click (select question)
  const handleRightSideClick = (index) => {
    setSelectedQuestionIndex(index);
  };

  return (
    <>
      <Helmet>
        <title>Storage Room - Help Center Single</title>
      </Helmet>
      <PagesBanner
        pagesBg={helpcenterBg}
        pagesLink="We’re Here to Help"
        rootLink="Help Center"
        nestedLink={"banner"}
        isDynamicNested={true}
      />
      <div className="padding container">
        <div className="mt-10 grid md:grid-cols-12 gap-4 md:gap-10 lg:gap-[90px]">
          {/* Left Side (Questions and Answers) */}
          <div className="md:col-span-8">
            {isGetHelpCenterLoading ? (
              <div>
                <Skeleton className="h-8 w-3/4 mb-4" />{" "}
                {/* Question title skeleton */}
                <Skeleton className="h-5 w-full mb-2" /> {/* Answer skeleton */}
                <Skeleton className="h-5 w-5/6 mb-2" />
                <Skeleton className="h-5 w-4/6" />
              </div>
            ) : (
              <>
                <h2 className="font-semibold text-2xl md:text-3xl lg:text-4xl mb-6 md:mb-10 lg:mb-[54px]">
                  {findArticleSingleData?.qa_pairs?.[selectedQuestionIndex]?.q}
                </h2>
                {selectedQuestionIndex !== null && (
                  <div className="mt-2">
                    <p>
                      {
                        findArticleSingleData?.qa_pairs?.[selectedQuestionIndex]
                          ?.a
                      }
                    </p>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Right Side (Related Articles) */}
          <div className="md:col-span-4">
            <h3 className="font-semibold text-2xl md:text-3xl mb-6 md:mb-10 lg:mb-[54px]">
              Related Articles
            </h3>
            <div className="space-y-3 md:space-y-5">
              {isGetHelpCenterLoading
                ? Array(5)
                    .fill(0)
                    .map((_, index) => (
                      <div key={index} className="py-5 border-t px-4">
                        <Skeleton className="h-6 w-3/4" />{" "}
                        {/* Article title skeleton */}
                      </div>
                    ))
                : findArticleSingleData?.qa_pairs?.map((article, ind) => (
                    <div
                      key={ind}
                      onClick={() => handleRightSideClick(ind)}
                      className={`cursor-pointer py-5 flex justify-between items-center border-t px-4 ${
                        selectedQuestionIndex === ind ? "bg-primary/10 " : ""
                      }`}
                    >
                      <p>{article.q}</p>
                      <button className="ml-2 text-xl">{`>`}</button>
                    </div>
                  ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HelpCenterSingle;
