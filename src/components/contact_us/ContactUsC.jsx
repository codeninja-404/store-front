import ContactForm from "./ContactForm";
import GetInTouch from "./GetInTouch";

function ContactUsC() {
  return (
    <section className="my-[40px] md:my-[60px] lg:my-[80px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 container gap-4 md:gap-6 lg:gap-8">
        <GetInTouch />
        <ContactForm />
      </div>
    </section>
  );
}

export default ContactUsC;
