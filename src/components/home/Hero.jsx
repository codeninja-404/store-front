import heroBg from "@/assets/hero-bg.png";
import { useLazyGetZipCodeLocationQuery } from "@/services/api/pages/zipCodeLocation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

function Hero() {
  const navigate = useNavigate();

  // check zip code
  const [getZipCodeLocation] = useLazyGetZipCodeLocationQuery();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // handle zip code
  const handleZipCode = async (formData) => {
    try {
      const response = await getZipCodeLocation(formData.zipCode);
      if (response?.data?.zip_code) {
        toast.success("Zip code found!");
        navigate(`/storage-collection?zip=${formData.zipCode}`, {
          replace: true,
        });
      } else {
        toast.error("Zip code not found!");
      }
    } catch (error) {
      toast.error(error?.message);
    }
  };
  return (
    <section
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="h-[350px] md:h-[calc(100vh-10vh-72px)] max-h-[854px] min-h-[500px] flex items-center lg:items-start text-white"
    >
      <div className="container mt-8">
        <div className="flex flex-col gap-3 justify-center items-center md:justify-normal md:items-start text-center md:text-left lg:max-w-3xl lg:mr-auto">
          <div className="relative">
            <div className="hidden md:inline-block md:w-[5px] lg:w-[12px] h-full bg-primary absolute rounded-md"></div>
            <h1 className="text-3xl md:text-4xl lg:text-[72px] font-bold lg:leading-[82px] md:ml-3 lg:ml-6">
              {/* Simplify, Organize, Access Anywhere */}
              Store, Sell, Simplify
            </h1>
          </div>

          <p className="text-white">
            {/* Take control of your space with our smart storage solutions. Easily
            organize and declutter your belongings, and access them anytime,
            anywhere with seamless convenience. */}
            Sell Simplify with “Take Control of your space with a smarter
            solution—store your stuff, sell what you don’t need, and simplify
            your life. Turn excess into cash or keep it safe; we give you the
            options to make it happen on your terms.
          </p>

          {/* get pricing form */}
          <form
            onSubmit={handleSubmit(handleZipCode)}
            className="flex relative !min-w-[300px] max-w-[400px] mt-7"
          >
            <Input
              name="zipCode"
              type="number"
              className="rounded-sm !min-w-[200px]"
              placeholder="Zip Code"
              {...register("zipCode", { required: true })}
            />

            <Button className="absolute right-0 top-1/2 -translate-y-1/2 rounded-sm rounded-tl-none rounded-bl-none z-10">
              Get Pricing
            </Button>
          </form>
          {errors.zipCode && (
            <span className="text-xs font-bold text-red-500">
              Zip Code Required!
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;
