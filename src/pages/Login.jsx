import authImage from "@/assets/auth-img.png";
import authShadow from "@/assets/login-shadow.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useAdminLoginMutation,
  useForgotPasswordMutation,
} from "@/services/api/auth/authApiSlice";
import { storeAuthData } from "@/services/feature/authSlice";
import Logo from "@/shared/header/Logo";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // const [isDialogOpen, setIsDialogOpen] = useState(false); // State to control the modal

  // useForm for login form
  const {
    register: registerLogin,
    handleSubmit: handleSubmitLogin,
    formState: { errors: loginErrors },
  } = useForm();

  // useForm for forgot password form
  // const {
  //   register: registerForgotPassword,
  //   handleSubmit: handleSubmitForgotPassword,
  //   formState: { errors: forgotPasswordErrors },
  // } = useForm();

  const [loginUser] = useAdminLoginMutation();
  const [forgotPassword] = useForgotPasswordMutation();

  // handle login
  const handleLogin = async (data) => {
    try {
      const { email, password } = data;
      const {
        token,
        user,
        role,
        status,
        message: serverMessage,
      } = await loginUser({ email, password }).unwrap();

      if (token) {
        localStorage.setItem("clutterAdminToken", token);
        dispatch(storeAuthData({ token, user, role }));
        toast.success("Login successful");
        navigate("/");
      } else if (status === 422) {
        toast.error(serverMessage);
      }
    } catch (error) {
      toast.error("Login failed. Please check your credentials.");
    }
  };

  return (
    <>
      <Helmet>
        <title>Storage Room - Login</title>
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
                <h1 className="font-poppins font-bold text-3xl md:text-4xl lg:text-[56px] my-6 md:my-8 lg:my-10">
                  Welcome Back
                </h1>

                {/* Login form */}
                <form
                  onSubmit={handleSubmitLogin(handleLogin)}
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
                      {...registerLogin("email", { required: true })}
                    />
                    {loginErrors.email && (
                      <span className="text-red-500 font-semibold text-xs">
                        Email is required!
                      </span>
                    )}
                  </div>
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
                  <Button className="w-full">Login</Button>
                </form>
              </div>
              <Link
                to="/forgot-password"
                className="text-primary font-semibold text-right mt-4 cursor-pointer ml-auto flex justify-end mr-4"
              >
                Forgot Password
              </Link>

              {/* Forgot Password form */}
              {/* <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <p className="text-primary font-semibold text-right mt-4 cursor-pointer">
                    Forgot Password
                  </p>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Please provide your email</DialogTitle>
                  </DialogHeader>
                  <form
                    onSubmit={handleSubmitForgotPassword(handleForgotPassword)}
                    className="space-y-2"
                  >
                    <div className="grid flex-1 gap-2">
                      <Label htmlFor="forgot-email">Email</Label>
                      <Input
                        type="email"
                        id="forgot-email"
                        placeholder="Your email address"
                        {...registerForgotPassword("email", { required: true })}
                      />
                      {forgotPasswordErrors.email && (
                        <span className="text-red-500 font-semibold text-xs">
                          Email is required!
                        </span>
                      )}
                    </div>
                    <div className="ml-auto flex justify-end">
                      <Button type="submit">Send</Button>
                    </div>
                  </form>
                </DialogContent>
              </Dialog> */}

              <p className="text-[#4A4B54] mt-6 md:mt-8 lg:mt-10">
                You Have No Account
                <Link
                  to="/signup"
                  className="text-primary font-semibold hover:underline"
                >
                  {" "}
                  Sign up
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Login;
