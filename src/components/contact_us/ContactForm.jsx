import { useSendContactUsMutation } from "@/services/api/pages/contactUsSlice";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";

function ContactForm() {
  // contact us form data
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // send contact form data
  const [sendContactFormData] = useSendContactUsMutation();

  // hanlde form submit
  const handleFormSubmit = async (data) => {
    try {
      const response = await sendContactFormData(data).unwrap();
      if (response) {
        toast.success("Form submitted successfully");
        reset();
      }
    } catch (error) {
      toast.error("Failed to submit");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="bg-[#F2F9FF] p-4 md:p-8 lg:py-[60px] lg:px-[48px] grid grid-cols-2 gap-x-4 gap-y-8"
    >
      <div className="col-span-2 grid w-full items-center gap-1.5">
        <Label htmlFor="yourName">Your Name</Label>
        <Input
          type="text"
          id="yourName"
          placeholder="Your Name"
          {...register("name", { required: true })}
        />
        {errors.name && (
          <span className="text-xs font-semibold text-red-500">
            Please provide your name!
          </span>
        )}
      </div>
      <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          type="email"
          id="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />
        {errors.email && (
          <span className="text-xs font-semibold text-red-500">
            Please provide your email!
          </span>
        )}
      </div>
      <div className="col-span-2 md:col-span-1 grid w-full items-center gap-1.5">
        <Label htmlFor="tel">Telephone</Label>
        <Input
          type="number"
          id="tel"
          placeholder="Telephone"
          {...register("phone", { required: true })}
        />
        {errors.phone && (
          <span className="text-xs font-semibold text-red-500">
            Please provide your number!
          </span>
        )}
      </div>
      <div className="col-span-2 grid w-full items-center gap-1.5">
        <Label htmlFor="subject">Subject</Label>
        <Input
          type="text"
          id="subject"
          placeholder="Subject"
          {...register("subject", { required: true })}
        />
        {errors.subject && (
          <span className="text-xs font-semibold text-red-500">
            Provide your subject
          </span>
        )}
      </div>

      <div className="col-span-2 grid w-full gap-1.5">
        <Label htmlFor="message">Comments / Questions</Label>
        <Textarea
          rows={8}
          id="message"
          placeholder="Comments"
          {...register("message", { required: true })}
        />
        {errors.message && (
          <span className="text-xs font-semibold text-red-500">
            Enter your message
          </span>
        )}
      </div>
      <div></div>
      <Button className="ml-auto">Submit</Button>
    </form>
  );
}

export default ContactForm;
