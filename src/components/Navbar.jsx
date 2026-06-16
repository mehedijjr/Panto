import { Link, NavLink } from "react-router-dom";
import { navItems } from "../utils/navItems";
import { FaBagShopping, FaBars } from "react-icons/fa6";
import { useContext, useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { CartContext } from "../context/CartContext";

const NavItems = ({ toggleMenu }) => {
  return (
    <ul className="flex flex-col md:flex-row items-center gap-8 md:space-x-8">
      {navItems.map((item, index) => (
        <li key={index}>
          <NavLink
            to={item.path}
            onClick={toggleMenu}
            className={({ isActive }) =>
              isActive ? "text-primary font-bold" : ""
            }
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  // cart item from context
  const {cartCount} = useContext(CartContext)

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition duration-300 ease-in-out ${
        isScrolled
          ? "bg-white shadow-md dark:text-black"
          : "bg-transparent text-white"
      }`}
    >
      <nav className="container max-w-360 mx-auto flex items-center justify-between px-4 py-6">
        {/* logo */}
        <Link to="/" className="font-bold text-2xl">
          Panto
        </Link>

        {/* hamburger menu for mobile */}
        <div
          onClick={toggleMenu}
          className="cursor-pointer text-2xl hover:text-primary md:hidden"
        >
          {isMenuOpen ? null : <FaBars />}
        </div>

        {/* mobile menu */}
        <div
          className={`fixed top-0 left-0 flex h-screen w-full transform flex-col items-center justify-center bg-black/80 text-white transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div
            className="absolute top-7 right-4 cursor-pointer text-2xl"
            onClick={toggleMenu}
          >
            <FaTimes />
          </div>

          <NavItems toggleMenu={toggleMenu} />
        </div>

        {/* desktop menu items */}
        <div className="hidden md:flex">
          <NavItems />
        </div>

        {/* cart icon */}
        <div className="relative hidden cursor-pointer md:block">
          <Link to="/cart" className="text-xl">
            <FaBagShopping />

            <sup className="absolute -top-1 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-white">
              {cartCount}
            </sup>
          </Link>
        </div>
      </nav>
    </header>
  );
};