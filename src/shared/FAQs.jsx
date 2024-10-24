import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetFaqQuery } from "@/services/api/pages/faqSlice";

function FAQs() {
  // get faq data
  const { data: getFaqData, isLoading } = useGetFaqQuery();

  const firstFaqDataId = getFaqData?.data[0]?.id;
  return (
    <section className="py-[40px] md:py-[60px] lg:py-[80px]">
      <div className="container">
        <h1 className=" text-2xl md:text-3xl lg:text-4xl font-bold text-secondary-foreground text-center max-w-2xl mx-auto mb-[35px] md:mb-[45px] lg:mb-[70px]">
          Frequently Asked Questions
        </h1>

        {/* accordion */}
        <Accordion
          defaultValue={firstFaqDataId}
          type="single"
          collapsible
          className="max-w-3xl mx-auto space-y-4 md:space-y-5 lg:space-y-6"
        >
          {isLoading
            ? Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="flex flex-col space-y-3 ">
                  <Skeleton className="h-[100px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-[250px]" />
                    <Skeleton className="h-4 w-[200px]" />
                  </div>
                </div>
              ))
            : getFaqData?.data?.map((faq) => {
                return (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger>{faq.title}</AccordionTrigger>
                    <AccordionContent>{faq.description}</AccordionContent>
                  </AccordionItem>
                );
              })}
        </Accordion>
      </div>
    </section>
  );
}

export default FAQs;
