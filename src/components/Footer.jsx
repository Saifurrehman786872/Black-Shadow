import React from "react";
import Logo from "../assets/Logo.png";
import {
  FaEnvelope,
  FaFacebookSquare,
  FaGlobe,
  FaInstagramSquare,
  FaWhatsapp,
} from "react-icons/fa";
import { FaLinkedin, FaLinkedinIn } from "react-icons/fa6";
const Footer = () => {
  return (
    <>
      <div className="container mx-auto  py-20 px-8 lg:px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div className="text-gray-800">
          <img src={Logo} alt="" className="w-40" />
        </div>

        {/* Offices Section */}
        <div className="text-gray-800">
          <h3 className="font-barlow text-[25px] font-medium text-[#00605D] mb-3">
            Offices
          </h3>
          <p className="lg:text-lg text-sm text-[rgb(33, 41, 54)] leading-relaxed capitalize">
            Mamsellimyllynkatu 25,
            <br />
            F18 HELSINKI 00920
          </p>
        </div>

        {/* Affiliations Section */}
        <div className="text-gray-800">
          <h3 className="font-barlow text-[25px] font-medium mb-3 text-[#00605D]">
            Contact
          </h3>
          <div className="flex flex-col space-y-2 text-wrap break-words">
            <div className="flex items-center lg:text-lg text-sm space-x-2">
              <FaEnvelope />
              <a href="mailto:info@blackshadow.fi">info@blackshadow.fi</a>
            </div>
            <div className="flex items-center  lg:text-lg text-sm space-x-2">
              <FaGlobe />
              <a href="https://www.blackshadow.fi/">www.blackshadow.fi</a>
            </div>
            <div className="flex items-center  lg:text-lg text-sm  space-x-2">
              <FaWhatsapp />
              <a href="https://wa.link/flu2i4">+358417293583</a>
            </div>
            <div className="flex items-center  lg:text-lg text-sm space-x-2">
              <FaWhatsapp />
              <a href="https://wa.link/mgai10">+358442435365</a>
            </div>
          </div>
        </div>

        {/* Foundation Section */}
        <div className="text-gray-800">
          <h3 className="font-barlow text-[25px] font-medium mb-3 text-[#00605D]">
            Links
          </h3>
          <div className="flex space-x-3">
            <a
              href="https://www.facebook.com/people/Black-Shadow/61569813114638/"
              target="_blank"
            >
              <FaFacebookSquare className="text-[25px]" />
            </a>
            <a href="#">
              <FaInstagramSquare className="text-[25px]" />
            </a>
            <FaLinkedin className="text-[25px]" />
          </div>
        </div>
      </div>
      <div className="bg-[#212936] w-full text-center py-3 text-white text-sm font-roboto">
        Ⓒ 2024, Developed By DynamicBits
      </div>
    </>
  );
};

export default Footer;
