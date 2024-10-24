import { Button } from "@/components/ui/button";
import { useAdminLogoutMutation } from "@/services/api/auth/authApiSlice";
import { storeLogout } from "@/services/feature/authSlice";
import { MenuIcon, X } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Logo from "./Logo";
import Menu from "./Menu";

function Navbar() {
  // active menu
  const [activeMenu, setActiveMenu] = useState(false);
  const [adminLogout] = useAdminLogoutMutation();
  const dispatch = useDispatch();

  const { token: authToken } = useSelector((state) => state.auth);
  const token = localStorage.getItem("clutterAdminToken");

  const handleLogout = async () => {
    try {
      const { success } = await adminLogout().unwrap();

      if (success === "Successfully logged out of application") {
        dispatch(storeLogout());
        toast.success("Logout Successful");
        // navigate("/login");
      }
    } catch (error) {
      console.error(error);
      toast.error("Logout Failed");
    }
  };

  return (
    <header className="bg-white shadow-md lg:shadow-none py-2 sticky top-0 z-[9999]">
      <nav className="container flex justify-between items-center gap-4 ">
        {/* logo */}
        <Logo />
        {/* menu */}
        <Menu activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

        {/* btn */}
        <div className="flex items-center gap-4">
          {/* cart */}
          <Link
            to="/storage-collection"
            className="relative hidden md:inline-block"
          >
            <Button variant="outline">Your Cart</Button>
            {/* <span className="text-white bg-primary rounded-full size-7 flex justify-center items-center text-xs md:text-sm lg:text-base  absolute -top-2 lg:-top-3 -right-2 lg:-right-3 z-50">
              5
            </span> */}
          </Link>

          {/* login btn */}
          {/* <Button asChild>
            <Link to="/login">Login</Link>
          </Button> */}
          {authToken || token ? (
            <Button asChild>
              <Link onClick={() => handleLogout()}>Logout</Link>
            </Button>
          ) : (
            <Button asChild>
              <Link to="/login">Login</Link>
            </Button>
          )}

          {/* hamburger btn */}
          <button
            onClick={() => {
              setActiveMenu(!activeMenu);
            }}
            className={`lg:hidden relative z-50 ring-1 ring-black rounded-md p-[2px] ${
              activeMenu && "text-primary !ring-my-primary"
            }`}
          >
            {activeMenu ? <X /> : <MenuIcon />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
