import authImage from "@/assets/auth-img.png";
import authShadow from "@/assets/signup-shadow.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateUserAccountMutation } from "@/services/api/auth/authApiSlice";
import Logo from "@/shared/header/Logo";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [createUserAccount] = useCreateUserAccountMutation();

  // handle create account
  const handleCreateAccount = async (data) => {
    try {
      const newUserCreate = await createUserAccount(data).unwrap();
      if (newUserCreate.token) {
        toast.success("Temporary password sent to your email.");
        navigate("/login");
      } else {
        toast.error(
          newUserCreate?.data?.email[0] ||
            "Failed to create account. Please try again."
        );
      }
    } catch (error) {
      toast.error(error?.message);
    }
  };
  return (
    <>
      <Helmet>
        <title>Storage Room - Sign Up</title>
      </Helmet>

      <section className="h-screen flex justify-center items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 container">
          {/* image */}
          <div className="hidden md:flex bg-primary items-end justify-center ">
            <img className="max-h-[880px]" src={authImage} alt="login" />
          </div>
          <div className="flex flex-col justify-center">
            <div className="max-w-[500px] mx-auto ">
              <div className="flex flex-col justify-center items-center ">
                {/* logo */}
                <Logo />
                <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-[56px] my-6 md:my-8 lg:my-10">
                  Create Account
                </h1>

                {/* form */}
                <form
                  onSubmit={handleSubmit(handleCreateAccount)}
                  style={{
                    backgroundImage: `url(${authShadow})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  className="w-full space-y-7 p-4"
                >
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      type="email"
                      id="email"
                      {...register("email", { required: true })}
                    />
                    {errors.email && (
                      <span className="text-xs font-semibold text-red-500">
                        Please enter your email address?
                      </span>
                    )}
                  </div>

                  <Button className="w-full">Send E-Mail</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default SignUp;
