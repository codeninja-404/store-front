import moreSpaceBg from "@/assets/more-space-bg.png";
import { GetApiProvider } from "@/context/ApiProvider";
import { useLazyGetZipCodeLocationQuery } from "@/services/api/pages/zipCodeLocation";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

function MoreSpace() {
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
        toast.error("Storage Room services not yet available in your area");
      }
    } catch (error) {
      toast.error(error?.message);
    }
  };

  const { lastServicesData } = useContext(GetApiProvider);
  return (
    <section
      style={{
        background: `linear-gradient(97deg, rgb(20 205 155 / 46%), rgb(0 0 0 / 0%)) ,url(${moreSpaceBg})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      className="py-[40px] md:py-[60px] lg:py-[80px] !bg-left md:!bg-center"
    >
      <div className="container">
        <div className="flex flex-col gap-3 justify-center items-center md:justify-normal md:items-start text-center md:text-left md:max-w-xl lg:mr-auto text-white">
          <h1 className="text-2xl lg:text-[40px] font-bold lg:leading-[58px]">
            {` Need More Space? We've Got You Covered!`}
          </h1>

          <p className="text-white text-sm">{lastServicesData?.description}</p>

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

export default MoreSpace;
