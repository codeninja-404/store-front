// import authImage from "@/assets/auth-img.png";
// import authShadow from "@/assets/login-shadow.png";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import {
//   useAdminLoginMutation,
//   useForgotPasswordMutation,
// } from "@/services/api/auth/authApiSlice";
// import { storeAuthData } from "@/services/feature/authSlice";
// import Logo from "@/shared/header/Logo";
// import { Helmet } from "react-helmet-async";
// import { useForm } from "react-hook-form";
// import toast from "react-hot-toast";
// import { useDispatch } from "react-redux";
// import { Link, useNavigate } from "react-router-dom";

// function LandingPage() {
//   const navigate = useNavigate();

//   // handle login
//   const handleSystemLogin = async (data) => {
//     if (data) {
//       navigate("/");
//     }
//   };

//   return (
//     <>
//       <Helmet>
//         <title>Storage Room - Login</title>
//       </Helmet>
//       <section className="h-screen flex justify-center items-center">
//         <div className="grid grid-cols-1 md:grid-cols-2 container">
//           {/* image */}
//           <div className="hidden md:flex bg-primary items-end justify-center">
//             <img className="max-h-[880px]" src={authImage} alt="login" />
//           </div>
//           <div className="flex flex-col justify-center">
//             <div className="max-w-[500px] mx-auto">
//               <div className="flex flex-col justify-center items-center">
//                 {/* logo */}
//                 <Logo />
//                 <h1 className="font-poppins font-bold text-lg md:text-4xl text-center px-2 my-6 md:my-8 lg:my-10">
//                   Welcome At Storage Room
//                 </h1>

//                 {/* Login form */}
//                 <form
//                   onSubmit={handleSubmitLogin(handleLogin)}
//                   style={{
//                     backgroundImage: `url(${authShadow})`,
//                     backgroundRepeat: "no-repeat",
//                     backgroundSize: "cover",
//                     backgroundPosition: "center",
//                   }}
//                   className="w-full space-y-7 p-4"
//                 >
//                   <div className="grid w-full items-center gap-1.5 pb-7">
//                     <Label htmlFor="password">Password</Label>
//                     <Input
//                       type="password"
//                       id="password"
//                       {...registerLogin("password", { required: true })}
//                     />
//                     {loginErrors.password && (
//                       <span className="text-red-500 font-semibold text-xs">
//                         Password is required!
//                       </span>
//                     )}
//                   </div>
//                   <Button className="w-full">Enter Website</Button>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default LandingPage;

import authImage from "@/assets/auth-img.png";
import authShadow from "@/assets/login-shadow.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Logo from "@/shared/header/Logo";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

// Helper function to get a cookie value by name
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
};

// Helper function to set a cookie
const setCookie = (name, value, days) => {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + (value || "") + expires + "; path=/";
};

function LandingPage() {
  const navigate = useNavigate();

  // Get system login password from cookies
  const systemLoginPass = getCookie("systemLoginPass"); // Retrieve from cookies

  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: loginErrors },
  } = useForm();

  // handle login
  const handleSystemLogin = async (data) => {
    const { password } = data;

    // Cross-match the user input password with the system login password from cookies
    if (password === systemLoginPass) {
      // If password matches, store it in cookies as 'systemuserpass'
      setCookie("systemuserpass", password, 3650); // Store for 10 years
      toast.success("System login successful!");

      // Navigate to home or another page
      navigate("/");
    } else {
      // If password doesn't match, show an error toast
      toast.error("Incorrect system password. Please try again.");
    }
  };

  return (
    <>
      <Helmet>
        <title>Storage Room - System Login</title>
      </Helmet>
      <section className="h-screen flex justify-center items-center">
        <div className="grid grid-cols-1 md:grid-cols-2 container">
          {/* image */}
          <div className="hidden md:flex bg-primary items-end justify-center">
            <img className="max-h-[880px]" src={authImage} alt="login" />
          </div>
          <div className="flex flex-col justify-center">
            <div className="max-w-[500px] mx-auto">
              <div className="flex flex-col justify-center items-center">
                {/* logo */}
                <Logo />
                <h1 className="font-poppins font-bold text-lg md:text-4xl text-center px-2 my-6 md:my-8 lg:my-10">
                  Welcome At Storage Room
                </h1>

                {/* Login form */}
                <form
                  onSubmit={handleSubmitLogin(handleSystemLogin)} // Modified to call handleSystemLogin
                  style={{
                    backgroundImage: `url(${authShadow})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                  className="w-full space-y-7 p-4"
                >
                  <div className="grid w-full items-center gap-1.5 pb-7">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      type="password"
                      id="password"
                      {...registerLogin("password", { required: true })}
                    />
                    {loginErrors.password && (
                      <span className="text-red-500 font-semibold text-xs">
                        Password is required!
                      </span>
                    )}
                  </div>
                  <Button className="w-full">Enter Website</Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default LandingPage;
