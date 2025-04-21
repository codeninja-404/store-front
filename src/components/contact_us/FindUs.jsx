import findUsImg from "@/assets/findus-img.png";
import fileLock from "@/assets/icons/file-lock.svg";
import { GetApiProvider } from "@/context/ApiProvider";
import Social from "@/shared/Social";
import { MoveRight } from "lucide-react";
import { useContext } from "react";

function FindUs() {
  const { lastServicesData, getContactInformationData } =
    useContext(GetApiProvider);
  const formatPhoneNumber = (phoneNumber) => {
    if (!phoneNumber) return "";

    // Remove non-numeric characters except the leading +1
    const cleaned = phoneNumber.replace(/[^\d]/g, "");

    // Ensure the number has at least 11 digits (including the +1)
    if (cleaned.length !== 11 || !cleaned.startsWith("1")) return phoneNumber;

    // Format as +1 (XXX) XXX-XXXX
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(
      7
    )}`;
  };
  return (
    <section className="mt-[40px] md:mt-[60px] lg:mt-[80px] bg-[#F2F9FF] lg:bg-transparent">
      <div className="grid grid-cols-1 lg:grid-cols-2 container">
        {/* image */}
        <div className="hidden lg:flex bg-[#023D79] items-end justify-center ">
          <img className="max-h-[880px]" src={findUsImg} alt="login" />
        </div>
        <div className="flex flex-col justify-center bg-[#F2F9FF] lg:pl-12 py-12">
          <h1 className="font-bold text-3xl md:text-4xl lg:text-[56px] mb-3">
            Find Us On:
          </h1>

          <p className="mt-2 mb-4">{lastServicesData?.description}</p>
          <div className="flex flex-col md:flex-row md:flex-wrap gap-5">
            <div className="flex items-center gap-4 md:gap-5">
              <div className="min-w-[90px] min-h-[90px] rounded-full bg-[#122B59] flex justify-center items-center text-center">
                <img className="max-w-[55px]" src={fileLock} alt="" />
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-xl lg:text-[22px]">
                  Call Center
                </h3>
                <h5 className="text-sm text-secondary-foreground font-medium">
                  {formatPhoneNumber(getContactInformationData?.phone_no_first)}
                </h5>
              </div>
            </div>

            <div className="flex items-center gap-4 md:gap-5">
              <div className="min-w-[90px] min-h-[90px] rounded-full bg-[#122B59] flex justify-center items-center text-center">
                <img className="max-w-[55px]" src={fileLock} alt="" />
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-xl lg:text-[22px]">
                  Email Address
                </h3>
                <h5 className="text-sm text-secondary-foreground font-medium">
                  {getContactInformationData?.contact_mail}
                </h5>
              </div>
            </div>

            <div className="flex items-center gap-4 md:gap-5">
              <div className="min-w-[90px] min-h-[90px] rounded-full bg-[#122B59] flex justify-center items-center text-center">
                <img className="max-w-[55px]" src={fileLock} alt="" />
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-xl lg:text-[22px]">
                  Location
                </h3>
                <h5 className="text-sm text-secondary-foreground font-medium">
                  {getContactInformationData?.contact_address}
                </h5>
              </div>
            </div>
          </div>

          <div className="mt-10 md:mt-12 lg:mt-[100px] flex items-center gap-4 md:gap-5 lg:gap-6">
            <h4 className="font-semibold text-2xl">Our Social Media</h4>
            <MoveRight />
            <Social />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FindUs;
