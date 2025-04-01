import { Separator } from "@/components/ui/separator";
import { GetApiProvider } from "@/context/ApiProvider";
import { Mail, MapPin, Phone } from "lucide-react";
import { useContext } from "react";
import { NavLink } from "react-router-dom";
import Logo from "../header/Logo";
import Social from "../Social";

function Footer() {
  // get copyright data
  const {
    getCopyrightData,
    isCopyrightDataLoading,
    getContactInformationData,
  } = useContext(GetApiProvider);
  // const formatPhoneNumber = (phoneNumber) => {
  //   if (!phoneNumber) return "";

  //   // Remove non-numeric characters
  //   const cleaned = phoneNumber.replace(/\D/g, "");

  //   // Format as (XXX) XXX-XXXX
  //   return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3");
  // };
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
    <footer className="font-inter text-sm text-muted-foreground">
      {/* footer top */}
      <div className="container grid grid-cols-2 lg:grid-cols-9 gap-8 py-[40px] md:py-[80px] lg:py-[120px]">
        {/* footer web info */}
        <div className="col-span-2 md:col-span-1 lg:col-span-3 ">
          {/* logo */}
          <div className="pb-5">
            <Logo />
          </div>
          {/* <p className="mt-3 lg:pr-10 my-4 lg:mb-10">
            {getCopyrightData?.description}
          </p> */}
          {/* social */}
          <div className=" ml-3">
            <Social />
          </div>
        </div>

        {/* about */}
        <div className=" lg:col-span-2 md:col-span-1">
          <div className="md:hidden mb-6">
            <Separator />
          </div>
          <h3 className="font-medium mb-4 md:mb-5 text-foreground">
            About Company
          </h3>

          <ul className="space-y-4">
            <li>
              <NavLink
                to="/about-us"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                About Us
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact-us"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                Contact Us
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/careers"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                Careers
              </NavLink>
            </li>

            {/* <li>
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                Blog
              </NavLink>
            </li> */}
          </ul>
        </div>

        {/* support */}
        <div className="lg:col-span-2  md:col-span-1">
          <div className="lg:hidden mb-6">
            <Separator />
          </div>
          <h3 className="font-medium mb-4 md:mb-5 text-foreground">Support</h3>

          <ul className="space-y-4">
            <li>
              <NavLink
                to="/about-us"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                Help Center
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/company"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                Company
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/location"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                Location
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/privacy-policy"
                className={({ isActive }) =>
                  isActive ? "text-primary" : "my-transition hover:text-primary"
                }
              >
                Privacy Policy
              </NavLink>
            </li>
          </ul>
        </div>

        {/* contact */}
        <div className="col-span-2 md:col-span-1 lg:col-span-2">
          <div className="lg:hidden mb-6">
            <Separator />
          </div>
          <h3 className="font-medium mb-4 md:mb-5 text-foreground">Contact</h3>
          <ul className="space-y-4 *:flex *:items-center *:gap-1">
            <li className="!items-start ">
              <MapPin size={14} className="text-foreground mt-[5px]" />
              {getContactInformationData?.contact_address}
            </li>
            <li>
              <Phone size={14} className="text-foreground" />
              {formatPhoneNumber(getContactInformationData?.phone_no_first)}
              <br />
              {formatPhoneNumber(getContactInformationData?.phone_no_second)}
            </li>

            <li>
              <Mail size={14} className="text-foreground" />
              {getContactInformationData?.email_address_first}
              <br /> {getContactInformationData?.email_address_second}
            </li>
          </ul>
        </div>
      </div>
      <Separator />
      {/* footer bottom */}
      <div className="text-center text-muted-foreground bg-cod-gray-50 py-6">
        {isCopyrightDataLoading ? (
          <span className="text-red-500">
            Error loading copyright data. Please try again later.
          </span>
        ) : (
          <span>{getCopyrightData.footer}</span>
        )}
      </div>
    </footer>
  );
}

export default Footer;
