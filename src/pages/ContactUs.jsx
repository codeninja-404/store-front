import contactusBg from "@/assets/contactus-bg.png";
import ContactUsC from "@/components/contact_us/ContactUsC";
import FindUs from "@/components/contact_us/FindUs";
import PagesBanner from "@/shared/PagesBanner";
import { Helmet } from "react-helmet-async";

function ContactUs() {
  return (
    <>
      <Helmet>
        <title>Storage Room - Contact Us</title>
      </Helmet>
      <PagesBanner pagesBg={contactusBg} pagesLink="Contact Us" />
      <FindUs />
      <ContactUsC />
    </>
  );
}

export default ContactUs;
