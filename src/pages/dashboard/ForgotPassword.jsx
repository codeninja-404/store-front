import authImage from "@/assets/auth-img.png";
import authShadow from "@/assets/login-shadow.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useForgotPasswordMutation,
  useResetPasswordMutation,
} from "@/services/api/auth/authApiSlice";
import Logo from "@/shared/header/Logo";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(""); // Store email for reset step
  const [isCodeSent, setIsCodeSent] = useState(false); // Track whether reset code has been sent

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [forgotPassword] = useForgotPasswordMutation();
  const [resetPassword] = useResetPasswordMutation(); // Reset password mutation

  // Handle forgot password submission
  const handleForgotPassword = async (data) => {
    try {
      const responseForgotPassword = await forgotPassword(data).unwrap();

      if (responseForgotPassword.message) {
        toast.success(
          responseForgotPassword.message || "Reset code sent to your email."
        );
        setEmail(data.email); // Save email for the reset step
        setIsCodeSent(true); // Switch to reset form
      } else {
        toast.error("User not found!");
      }
    } catch (error) {
      toast.error("Failed to send reset code!");
    }
  };

  // Handle reset password submission

  const handleResetPassword = async (data) => {
    try {
      const { code, password } = data;

      // Create a FormData object and append the data
      const formData = new FormData();
      formData.append("email", email); // Append email
      formData.append("code", code); // Append reset code
      formData.append("password", password); // Append new password

      const response = await resetPassword(formData).unwrap();

      if (response.message) {
        toast.success("Password reset successful");
        navigate("/login");
      }
      // console.log(response.message);
    } catch (error) {
      toast.error("Failed to reset password. Please try again.");
    }
  };
  return (
    <>
      <Helmet>
        <title>Storage Room - Reset Password</title>
      </Helmet>
      <section className="h-screen flex justify-center items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 container">
          {/* Image Section */}
          <div className="hidden md:flex bg-primary items-end justify-center">
            <img className="max-h-[880px]" src={authImage} alt="login" />
          </div>

          {/* Form Section */}
          <div className="flex flex-col justify-center">
            <div className="max-w-[600px] mx-auto">
              <div className="flex flex-col justify-center items-center w-full">
                {/* Logo */}
                <Logo />
                <h1 className="font-poppins font-bold text-3xl my-6">
                  {isCodeSent
                    ? "Reset Your Password"
                    : "Enter email for verification code"}
                </h1>

                {/* Conditional Form Rendering */}
                <form
                  onSubmit={handleSubmit(
                    isCodeSent ? handleResetPassword : handleForgotPassword
                  )}
                  style={{
                    backgroundImage: `url(${authShadow})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  className="w-full space-y-7 p-4"
                >
                  {/* Step 1: Email field (always visible) */}
                  <div className="grid w-full items-center gap-1.5">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      type="email"
                      id="email"
                      {...register("email", { required: true })}
                      disabled={isCodeSent} // Disable email input after sending reset code
                    />
                    {errors.email && (
                      <span className="text-red-500 font-semibold text-xs">
                        Email is required!
                      </span>
                    )}
                  </div>

                  {/* Step 2: Reset Code and New Password fields (visible after code is sent) */}
                  {isCodeSent && (
                    <>
                      <div className="grid items-center gap-1.5">
                        <Label htmlFor="code">Reset Code</Label>
                        <Input
                          type="text"
                          id="code"
                          {...register("code", { required: true })}
                          placeholder="Enter reset code"
                        />
                        {errors.code && (
                          <span className="text-red-500 font-semibold text-xs">
                            Reset code is required!
                          </span>
                        )}
                      </div>

                      <div className="grid w-full items-center gap-1.5">
                        <Label htmlFor="password">New Password</Label>
                        <Input
                          type="password"
                          id="password"
                          {...register("password", { required: true })}
                          placeholder="Enter new password"
                        />
                        {errors.password && (
                          <span className="text-red-500 font-semibold text-xs">
                            New password is required!
                          </span>
                        )}
                      </div>
                    </>
                  )}

                  {/* Submit Button */}
                  <Button className="w-full">
                    {isCodeSent ? "Reset Password" : "Send Reset Code"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ForgotPassword;
