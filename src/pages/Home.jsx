import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import NavBar from "../components/Navbar";
import Banner from "../assets/banner.jpg";
import aboutimg from "../assets/about bg.png";
import Button from "../components/Button";
import Footer from "../components/Footer";
import FlipCard from "../components/FlipCard";
import img1 from "../assets/vat return.jpg";
import img2 from "../assets/Periodic.jpg";
import img3 from "../assets/company.jpg";
import img4 from "../assets/view all background .jpg";
import { FaSlidersH, FaPercentage, FaHeadset, FaUsers } from "react-icons/fa";
import image from "../assets/section4.jpeg";
import ContactBG from "../assets/contactbg.jpg";
import BusinessForm from "../components/BusinessForm";
import icon1 from "../assets/icons8-customize-32.png";
import icon2 from "../assets/icons8-discount-50.png";
import icon3 from "../assets/icons8-online-support-50.png";
import icon4 from "../assets/icons8-team-30.png";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaRotateLeft, FaSquarePollVertical, FaUserPen } from "react-icons/fa6";
const items = [
  {
    title: (
      <>
        Customized packages <br /> according to need
      </>
    ),
    icon: <FaSlidersH />,
  },
  {
    title: (
      <>
        Early bird <br /> discounts
      </>
    ),
    icon: <FaPercentage />,
  },
  {
    title: (
      <>
        Active support <br /> and guidance
      </>
    ),
    icon: <FaHeadset />,
  },
  {
    title: (
      <>
        Experienced and <br /> professional team
      </>
    ),
    icon: <FaUsers />,
  },
];
const Home = () => {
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
      {/* NAVBAR */}
      <NavBar />
      {/* HERO BANNER */}
      <section
        className="w-full bg-cover bg-fixed bg-center h-[500px] flex items-center"
        style={{
          backgroundImage: `url('${Banner}')`,
          backgroundAttachment: "fixed",
        }}
      >
        <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-4">
          {/* Announcement Text */}
          <h1
            className="text-[#212936] font-barlow font-bold text-4xl sm:text-5xl md:text-6xl leading-tight mb-6"
            data-aos="fade-up"
          >
            Drive Your Self Forward, <br /> Let We Handle the Numbers
          </h1>
        </div>
      </section>

      {/* SPACER */}
      {/* ABOUT */}
      <div className="container h-[100px]" id="about"></div>

      <section className="bg-white py-8">
        <div className="relative">
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center top-[80px]  bottom-[-80px] left-[-223px]"
            style={{
              backgroundImage: `url('${aboutimg}')`,
            }}
          ></div>

          {/* Content Container */}
          <div
            className="relative  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            data-aos="fade-up"
          >
            <div className="max-w-2xl mx-auto bg-gray-900 text-white lg:ml-[20px] rounded-md shadow-lg p-8 md:mt-[-5em]">
              <h2
                data-aos="fade-up"
                className="text-[39px] font-barlow uppercase font-bold text-white"
                style={{ fontWeight: "500" }}
              >
                Why Choose Blackshadow?
              </h2>
              <p
                className="text-[16px] leading-[30px] font-roboto text-white "
                style={{ fontWeight: "400" }}
              >
                At Blackshadow, we specialize in providing book keeping and
                accounting solutions specifically designed for toiminimi owners
                in the delivery and taxi sectors. Our expertise ensures your
                financial records are accurate, compliant, and hassle-free.
              </p>
              <p
                className="text-[16px] leading-[30px] font-roboto text-white "
                style={{ fontWeight: "400" }}
              >
                We offer a comprehensive range of services, including VAT
                filing, financial reporting, and company registration support.
                Our solutions are tailored to help your business operate
                efficiently and achieve sustainable growth.
              </p>
              <p
                className="text-[16px] leading-[30px] font-roboto text-white "
                style={{ fontWeight: "400" }}
              >
                What sets us apart is our commitment to reliability,
                affordability, and client-centric service. By partnering with
                Blackshadow, you can focus on your core business while we handle
                the complexities of your financial management.
              </p>

              <p
                className="text-[16px] leading-[30px] font-roboto text-white "
                style={{ fontWeight: "400" }}
              >
                Your success is our priority. Let Blackshadow manage your
                finances so you can drive your business forward with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* SPACER */}
      <div className="container h-[150px]"></div>
      {/* SERVICES */}
      <section className="bg-gray-50 py-16 px-6 " id="services">
        <div className="max-w-6xl mx-auto flex flex-col  lg:flex-row items-start">
          {/* Left Side - Title and Description */}
          <div className="lg:w-1/3 space-y-6 mr-12">
            <h2
              data-aos="fade-up"
              className="text-[39px] font-barlow uppercase font-bold text-[#212936]"
              style={{ fontWeight: "500" }}
            >
              Services We Offer
            </h2>
            <p
              data-aos="fade-up"
              data-aos-duration="2000"
              className="text-[16px] leading-[30px] font-roboto text-[#212936] "
              style={{ fontWeight: "400" }}
            >
              Are you a toiminimi owner struggling to manage your accounts, file
              VAT returns, or handle company registration? Worry no more! At
              Blackshadow, we provide end-to-end solutions to simplify your
              financial management. Our services include VAT return filing,
              financial reporting, company registration assistance, and expert
              bookkeeping and accounting. With us, managing your finances
              becomes stress-free, so you can focus on growing your business
              with confidence.
            </p>
            <Button text="View All Services" />
          </div>

          {/* Right Side - Cards */}
          <div className="lg:w-2/3 w-full grid grid-cols-1 sm:grid-cols-2 gap-2  mt-8 lg:mt-0">
            <div
              className="flex md:justify-end justify-center"
              data-aos="fade-up"
              data-aos-duration="2000"
            >
              <FlipCard
                img={img1}
                icon={<FaRotateLeft />}
                title="VAT Returns"
                // shortDisc="Timely preparation and filing of periodic and annual VAT returns."
                description="Timely preparation and filing of periodic and annual VAT returns."
                btnText="Explore More"
              />
            </div>
            <div
              data-aos="fade-up"
              data-aos-duration="2500"
              className="flex md:justify-start justify-center"
            >
              <FlipCard
                img={img2}
                icon={<FaSquarePollVertical />}
                title="Periodic & Annual Financial Reporting"
                shortDisc="Ensuring your books are accurate, compliant, and ready when you need them."
                description="Ensuring your books are accurate, compliant, and ready when you need them."
                btnText="Explore More"
              />
            </div>
            <div
              className="flex md:justify-end justify-center"
              data-aos="fade-up"
              data-aos-duration="2000"
            >
              <FlipCard
                img={img3}
                icon={<FaUserPen />}
                title="Company Registration Assistance"
                // shortDisc="Start your business with confidence"
                description="Start your business with confidence—we guide you through every registration requirement."
                btnText="Explore More"
              />
            </div>
            <div
              data-aos="fade-up"
              data-aos-duration="2500"
              className="flex md:justify-start justify-center"
            >
              <FlipCard
                img={img4}
                icon={<FaHeadset />}
                title="Customized Financial Support"
                // shortDisc="Personalized help with essential requirements so your business runs smoothly."
                description="Personalized help with essential requirements so your business runs smoothly."
                btnText="Explore More"
              />
            </div>
          </div>
        </div>
      </section>
      {/* CAREER SECTION */}
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-3  gap-8 w-full max-w-7xl">
          {/* Left Section - Text Content */}
          <div className="space-y-6 lg:col-span-1">
            <h2
              data-aos="fade-up"
              className="text-[39px] font-barlow uppercase font-bold text-[#212936]"
              style={{ fontWeight: "500" }}
            >
              Enrich Your Experience
            </h2>
            {/* <p
              className="font-roboto  text-gray-800"
              style={{ fontWeight: "500" }}
            >
              Marcum offers a great career with exceptional benefits.
            </p> */}
            <p
              data-aos="fade-up"
              data-aos-duration="2000"
              className="text-[16px] leading-[30px] font-roboto text-[#212936] "
              style={{ fontWeight: "400" }}
            >
              At Blackshadow, we’re dedicated to providing an exceptional
              experience that’s tailored to you. Whether you’re looking for
              personalized solutions, reliable assistance, or professional
              expertise, we’ve got you covered. Our focus is on ensuring your
              satisfaction every step of the way. With our commitment to quality
              and innovation, you can trust us to deliver services that not only
              meet but exceed your expectations.
            </p>
            {/* <Button text="Explore Careers" /> */}
          </div>

          <div className="col-span-2 w-full flex">
            {/* Center Section - Image */}
            <div className="lg:col-span-1 relative ">
              <img
                src={image}
                alt="Career at Marcum"
                className="rounded-sm shadow-lg object-cover overlay-hover h-[34.375em] w-full"
              />
              <div className="absolute inset-0 bg-black bg-opacity-60 rounded-sm"></div>
            </div>

            {/* Right Section - Icon Cards */}
            <div className="lg:col-span-1 flex flex-col z-10 space-y-8 justify-center ml-[-40px]">
              {items.map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="flex-shrink-0 bg-[#006164] text-white w-20 h-20 flex items-center justify-center text-2xl mr-4 z-20">
                    {item.icon}
                  </div>

                  <div>
                    <h3
                      className="text-xl uppercase font-barlow  text-gray-800"
                      style={{ fontWeight: "500" }}
                      data-aos="fade-right"
                      data-aos-duration="2000"
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* SPACER */}
      {/* CONTACT SECTION */}
      <div className="container h-[100px]" id="contact"></div>
      <div
        className="h-[780px] relative bg-cover "
        style={{ backgroundImage: `url('${ContactBG}')` }}
      >
        <div class="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"></div>
        <div
          className="relative max-w-8xl md:left-auto md:right-[30px] right-5 left-5 mx-auto px-4 sm:px-6 lg:px-8"
          id="contact"
          data-aos="fade-up"
        >
          <div className="max-w-2xl mx-auto absolute top-[-90px] right-8 bg-gray-900 text-white rounded-lg shadow-lg p-8">
            <BusinessForm />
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

export default Home;
