import React, { useState } from "react";
import { AiOutlineMenu, AiOutlineClose } from "react-icons/ai";
import { Link as ScrollLink, scroller } from "react-scroll";
import Logo from "../assets/Logo.png";
import Button from "./Button";
import { useNavigate, Link } from "react-router-dom";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleScroll = (section) => {
    scroller.scrollTo(section, {
      duration: 500,
      smooth: "easeInOutQuad",
    });
  };

  const handleRedirectAndScroll = (section) => {
    if (window.location.pathname !== "/") {
      navigate("/");
      setTimeout(() => handleScroll(section), 500);
    } else {
      handleScroll(section);
    }
    setIsOpen(false);
  };

  return (
    <header className="bg-white sticky w-full z-50">
      <div className="mx-auto max-w-[1320px] flex justify-between items-center p-4">
        {/* Logo */}
        <div className="flex items-center">
          <img src={Logo} alt="Logo" className="w-28" />
        </div>

        {/* Nav Links */}
        <nav className="hidden lg:flex space-x-8 text-[16px] font-semibold">
          <Link
            to="/"
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Home
          </Link>
          <span
            onClick={() => handleRedirectAndScroll("about")}
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            About Us
          </span>
          <span
            onClick={() => handleRedirectAndScroll("services")}
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Services
          </span>
          <Link
            to="/mission"
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Mission
          </Link>
          <Link
            to="/vision"
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Vision
          </Link>
        </nav>

        {/* Contact Button */}
        <div className="hidden lg:inline-block">
          <Button
            text="Contact Us"
            onClick={() => handleRedirectAndScroll("contact")}
          />
        </div>

        {/* Mobile Menu Icon */}
        <button className="lg:hidden text-2xl" onClick={toggleMenu}>
          {isOpen ? <AiOutlineClose /> : <AiOutlineMenu />}
        </button>
      </div>

      {/* Full-Screen Off-Canvas Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-full bg-white shadow-lg transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b">
          <button className="text-2xl ml-auto" onClick={toggleMenu}>
            <AiOutlineClose />
          </button>
        </div>

        <nav className="flex flex-col items-start pl-8 space-y-8 mt-16">
          <Link
            to="/"
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Home
          </Link>
          <span
            onClick={() => handleRedirectAndScroll("about")}
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            About Us
          </span>
          <span
            onClick={() => handleRedirectAndScroll("services")}
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Services
          </span>
          <Link
            to="/mission"
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Mission
          </Link>
          <Link
            to="/vision"
            className="font-roboto text-[16px] font-medium text-[#212936] hover:text-[#006164] transition cursor-pointer"
          >
            Vision
          </Link>
          <span
            onClick={() => handleRedirectAndScroll("contact")}
            className="bg-[#006164] text-white px-6 py-3 hover:bg-[#212936] transition transform skew-x-[-20deg] cursor-pointer"
          >
            <span className="block transform font-medium font-roboto text-[16px] skew-x-[20deg]">
              Contact Us
            </span>
          </span>
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
