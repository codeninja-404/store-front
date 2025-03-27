import { Skeleton } from "@/components/ui/skeleton";
import { GetApiProvider } from "@/context/ApiProvider";
import { useContext } from "react";
import { Link } from "react-router-dom";

function Logo({ top = false }) {
  // get site logo
  const { getLogoData, isLogoDataLoading } = useContext(GetApiProvider);

  return (
    <Link to="/" className="flex items-center gap-1 ">
      {isLogoDataLoading ? (
        <Skeleton className="w-[300px] h-[40px] bg-primary/20" />
      ) : (
        <img
          className={`${top ? "w-[450px]" : "w-[200px]"} h-auto  object-fill"`}
          src={getLogoData?.logo}
        />
      )}

      {/* <img
        className="max-w-[40px] md:max-w-[35px] lg:max-w-[40px] h-auto object-cover"
        src={getLogoData?.logo}
      /> */}
      {/* <span className="uppercase text-[#3672cc] font-extrabold font-inter text-base md:text-sm lg:text-lg">
        Storage Room
      </span> */}
    </Link>
  );
}

export default Logo;
