import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

// menu items
const menuItems = [
  { id: 1, name: "Home", link: "/" },
  { id: 2, name: "Service", link: "/service" },
  { id: 3, name: "About Us", link: "/about-us" },
  { id: 4, name: "Contact Us", link: "/contact-us" },
  // { id: 5, name: "Blog", link: "/blog" },
  // { id: 5, name: "Dashboard", link: "/dashboard" },
];

function Menu({ cls = "", activeMenu, setActiveMenu }) {
  const menuRef = useRef(null);
  const { token: authToken } = useSelector((state) => state.auth);
  const token = localStorage.getItem("clutterAdminToken");

  // Handle click outside to hide the menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenu(false); // Hide the menu if clicked outside
      }
    };

    if (activeMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [activeMenu, setActiveMenu]);

  return (
    <ul
      ref={menuRef}
      className={`flex flex-col lg:flex-row items-center justify-normal lg:justify-center gap-4 md:gap-5 lg:gap-6 font-medium text-right lg:text-center bg-white lg:bg-transparent shadow-custom lg:shadow-none p-4 absolute lg:static w-full -top-[200px] right-[0px] my-transition z-50 opacity-0 ${cls} ${
        activeMenu ? "!opacity-100 !top-[68px]" : " lg:!opacity-100"
      }`}
    >
      {menuItems?.map((menu) => {
        return (
          <li key={menu.id}>
            <NavLink
              className={({ isActive }) => {
                return isActive
                  ? "text-primary"
                  : "text-black my-transition hover:text-primary";
              }}
              to={menu.link}
              onClick={() => setActiveMenu(false)} // Close menu when a menu item is clicked
            >
              {menu.name}
            </NavLink>
          </li>
        );
      })}
      {(authToken || token) && (
        <li key="dashboard">
          <NavLink
            className={({ isActive }) =>
              isActive
                ? "text-primary"
                : "text-black my-transition hover:text-primary"
            }
            to="/dashboard"
            onClick={() => setActiveMenu(false)} // Close menu when "Dashboard" is clicked
          >
            Dashboard
          </NavLink>
        </li>
      )}
    </ul>
  );
}

export default Menu;
