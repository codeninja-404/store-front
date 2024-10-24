import { Skeleton } from "@/components/ui/skeleton";
import { GetApiProvider } from "@/context/ApiProvider";
import { useContext } from "react";

function Social() {
  // get social links data
  const { getSocialLinksData, isSocialLinksDataLoading } =
    useContext(GetApiProvider);

  return (
    <div className="flex items-center justify-start gap-4 md:gap-5">
      {isSocialLinksDataLoading ? (
        Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            className="size-[35px] rounded-full bg-[#2a9aff]"
          />
        ))
      ) : (
        <>
          <a
            href={getSocialLinksData?.facebook_url}
            target="_blank"
            className="bg-[#2a9aff] p-2 rounded-full text-white ring-1 ring-transparent my-transition hover:bg-transparent hover:ring-[#2a9aff] hover:text-[#2a9aff]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-facebook"
            >
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a
            href={getSocialLinksData?.twitter_url}
            target="_blank"
            className="bg-[#2a9aff] p-2 rounded-full text-white ring-1 ring-transparent my-transition hover:bg-transparent hover:ring-[#2a9aff] hover:text-[#2a9aff]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-twitter"
            >
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
            </svg>
          </a>
          <a
            href={getSocialLinksData?.linkedin_url}
            target="_blank"
            className="bg-[#2a9aff] p-2 rounded-full text-white ring-1 ring-transparent my-transition hover:bg-transparent hover:ring-[#2a9aff] hover:text-[#2a9aff]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-linkedin"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href={getSocialLinksData?.instagram_url}
            target="_blank"
            className="bg-[#2a9aff] p-2 rounded-full text-white ring-1 ring-transparent my-transition hover:bg-transparent hover:ring-[#2a9aff] hover:text-[#2a9aff]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-instagram"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        </>
      )}
    </div>
  );
}

export default Social;
