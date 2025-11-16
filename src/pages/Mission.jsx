import React, { useEffect } from "react";
import NavBar from "../components/Navbar";
import Footer from "../components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import BusinessForm from "../components/BusinessForm";

const Mission = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out",
      once: true,
      delay: 12,
    });
  }, []);
  return (
    <>
      <NavBar />
      <div className="max-w-[1320px] px-4 sm:px-6 lg:px-8  mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2  gap-8  ">
          <div>
            <h2
              data-aos="fade-up"
              className="lg:text-[100px] text-[50px] lg:text-start text-center font-barlow uppercase font-bold text-[#212936]"
              style={{ fontWeight: "600" }}
            >
              Mission
            </h2>
          </div>
          <div>
            <div className="max-w-2xl mx-auto bg-gray-900 text-white rounded-lg shadow-lg p-8">
              <BusinessForm />
            </div>
          </div>
        </div>
      </div>
      {/* SPACER */}
      <div className="container h-[150px] "></div>
      <div className="bg-gray-50 border-t">
        <Footer />
      </div>
    </>
  );
};

export default Mission;
