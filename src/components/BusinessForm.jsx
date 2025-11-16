// import React, { useState } from "react";
// import Button from "./Button";

// const BusinessForm = () => {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     companyName: "",
//     phone: "",
//     email: "",
//     businessId: "",
//     businessType: "",
//     vehicleType: "",
//     language: "",
//   });

//   const [errors, setErrors] = useState({});

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   // Validate form fields
//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.firstName) newErrors.firstName = "First name is required.";
//     if (!formData.lastName) newErrors.lastName = "Last name is required.";
//     if (!formData.companyName)
//       newErrors.companyName = "Company name is required.";
//     if (!formData.phone) newErrors.phone = "Phone number is required.";
//     if (!formData.email) {
//       newErrors.email = "Email address is required.";
//     } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
//       newErrors.email = "Enter a valid email address.";
//     }
//     if (!formData.businessId)
//       newErrors.businessType = "Business Type is Required.";
//     if (!formData.businessType)
//       newErrors.businessType = "Select your business type.";
//     if (!formData.vehicleType)
//       newErrors.vehicleType = "Select your vehicle type.";
//     if (!formData.language)
//       newErrors.language = "Select your preferred contact language.";
//     return newErrors;
//   };

//   // Handle form submission
//   // const handleSubmit = (e) => {
//   //   e.preventDefault();
//   //   const validationErrors = validateForm();
//   //   if (Object.keys(validationErrors).length > 0) {
//   //     setErrors(validationErrors);
//   //   } else {
//   //     setErrors({});
//   //     console.log("Form Submitted:", formData);
//   //     alert("Form submitted successfully!");
//   //     // Add your API call or form submission logic here
//   //   }
//   // };
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     const validationErrors = validateForm();
//     if (Object.keys(validationErrors).length > 0) {
//       setErrors(validationErrors);
//     } else {
//       setErrors({});
//       // Send email using Email.js
//       emailjs
//         .send(
//           "service_h989g7f", // Replace with your Email.js service ID
//           "template_hp9tdzp", // Replace with your Email.js template ID
//           formData, // Data to send
//           "XlKTiyJk5UK2YD27g" // Replace with your Email.js user ID
//         )
//         .then(
//           (result) => {
//             console.log("Email sent successfully:", result.text);
//             alert("Email sent successfully!");
//             setFormData({
//               firstName: "",
//               lastName: "",
//               companyName: "",
//               phone: "",
//               email: "",
//               businessId: "",
//               businessType: "",
//               vehicleType: "",
//               language: "",
//             }); // Reset form
//           },
//           (error) => {
//             console.error("Error sending email:", error.text);
//             alert("There was an error sending the email. Please try again.");
//           }
//         );
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2
//         data-aos="fade-up"
//         className="text-[39px] font-barlow uppercase font-bold text-white"
//         style={{ fontWeight: "500" }}
//       >
//         Contact Us
//       </h2>
//       {/* <p
//         className="text-[16px] mb-4 font-roboto text-white "
//         style={{ fontWeight: "400" }}
//       >
//         Please fill out the form in a decent manner.
//       </p> */}
//       {/* First Row */}
//       <div className="flex flex-wrap gap-4 mb-4">
//         {/* First Name */}
//         <label className="block flex-1">
//           <span className="text-white font-roboto capitalize text-[14px] font-medium">
//             First Name
//           </span>
//           <input
//             type="text"
//             name="firstName"
//             value={formData.firstName}
//             onChange={handleChange}
//             className={`mt-1 block w-full px-3 py-3 rounded-sm ${
//               errors.firstName ? "border-red-500" : "border-gray-300"
//             }`}
//           />
//           {errors.firstName && (
//             <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
//           )}
//         </label>

//         {/* Last Name */}
//         <label className="block flex-1">
//           <span className="text-white font-roboto capitalize text-[14px] font-medium">
//             Last Name
//           </span>
//           <input
//             type="text"
//             name="lastName"
//             value={formData.lastName}
//             onChange={handleChange}
//             className={`mt-1 block w-full px-3 py-3 rounded-sm ${
//               errors.lastName ? "border-red-500" : "border-gray-300"
//             }`}
//           />
//           {errors.lastName && (
//             <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
//           )}
//         </label>
//       </div>

//       {/* Second Row */}
//       <div className="flex flex-wrap gap-4 mb-4">
//         {/* Company Name */}
//         <label className="block flex-1">
//           <span className="text-white font-roboto capitalize text-[14px] font-medium">
//             Company Name
//           </span>
//           <input
//             type="text"
//             name="companyName"
//             value={formData.companyName}
//             onChange={handleChange}
//             className={`mt-1 block w-full px-3 py-3 rounded-sm ${
//               errors.companyName ? "border-red-500" : "border-gray-300"
//             }`}
//           />
//           {errors.companyName && (
//             <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>
//           )}
//         </label>

//         {/* Phone Number */}
//         <label className="block flex-1">
//           <span className="text-white font-roboto capitalize text-[14px] font-medium">
//             Phone Number
//           </span>
//           <input
//             type="text"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             className={`mt-1 block w-full px-3 py-3 rounded-sm ${
//               errors.phone ? "border-red-500" : "border-gray-300"
//             }`}
//           />
//           {errors.phone && (
//             <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
//           )}
//         </label>
//       </div>

//       {/* Email Address */}
//       <label className="block mb-3">
//         <span className="text-white font-roboto capitalize text-[14px] font-medium">
//           Email Address
//         </span>
//         <input
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           className={`mt-1 block w-full px-3 py-3 rounded-sm${
//             errors.email ? "border-red-500" : "border-gray-300"
//           }`}
//         />
//         {errors.email && (
//           <p className="text-red-500 text-sm mt-1">{errors.email}</p>
//         )}
//       </label>
//       {/* Business ID */}
//       <label className="block mb-4">
//         <span>Business ID or Registration No</span>
//         <input
//           type="text"
//           name="businessId"
//           value={formData.businessId}
//           onChange={handleChange}
//           className={`mt-1 w-full px-3 py-2 rounded-sm ${
//             errors.businessId ? "border-red-500" : "border-gray-300"
//           }`}
//         />
//         {errors.businessId && (
//           <p className="text-red-500 text-sm mt-1">{errors.businessId}</p>
//         )}
//       </label>
//       {/* Business Type Dropdown */}
//       <label className="block mb-3">
//         <span className="text-white font-roboto capitalize text-[14px] font-medium">
//           What type of business do you operate?
//         </span>
//         <select
//           name="businessType"
//           value={formData.businessType}
//           onChange={handleChange}
//           className={`mt-1 block font-roboto font-medium text-[#111827] w-full px-3 py-3 rounded-sm${
//             errors.businessType ? "border-red-500" : "border-gray-300"
//           }`}
//         >
//           <option value="" disabled>
//             Select an option
//           </option>
//           <option value="food">Food Delivery Service</option>
//           <option value="taxi">Taxi Service</option>
//           <option value="other-delivery">Other Delivery Service</option>
//           <option value="manufacturing">Manufacturing</option>
//           <option value="other">Other</option>
//         </select>
//         {errors.businessType && (
//           <p className="text-red-500 text-sm mt-1">{errors.businessType}</p>
//         )}
//       </label>

//       {/* Vehicle Type Dropdown */}
//       <label className="block mb-3">
//         <span className="text-white font-roboto  capitalize text-[14px] font-medium">
//           What type of vehicle does your business use?
//         </span>
//         <select
//           name="vehicleType"
//           value={formData.vehicleType}
//           onChange={handleChange}
//           className={`mt-1 block font-roboto font-medium text-[#111827] w-full px-3 py-3 rounded-sm${
//             errors.vehicleType ? "border-red-500" : "border-gray-300"
//           }`}
//         >
//           <option value="" disabled>
//             Select an option
//           </option>
//           <option value="car">Car</option>
//           <option value="van">Van</option>
//           <option value="motorcycle">Motorcycle/E-Scooter</option>
//           <option value="bike">Bike</option>
//           <option value="other">Other</option>
//         </select>
//         {errors.vehicleType && (
//           <p className="text-red-500 text-sm mt-1">{errors.vehicleType}</p>
//         )}
//       </label>

//       {/* Language Preference Dropdown */}
//       <label className="block mb-3">
//         <span className="text-white font-roboto capitalize text-[14px] font-medium">
//           Preferred Contact Language
//         </span>
//         <select
//           name="language"
//           value={formData.language}
//           onChange={handleChange}
//           className={`mt-1 block w-full font-roboto font-medium text-[#111827] px-3 py-3 rounded-sm${
//             errors.language ? "border-red-500" : "border-gray-300"
//           }`}
//         >
//           <option value="" disabled>
//             Select an option
//           </option>
//           <option value="english">English</option>
//           <option value="finnish">Finnish</option>
//           <option value="urdu">Urdu/Hindi</option>
//           <option value="punjabi">Punjabi</option>
//           <option value="other">Other</option>
//         </select>
//         {errors.language && (
//           <p className="text-red-500 text-sm mt-1">{errors.language}</p>
//         )}
//       </label>

//       {/* Submit Button */}
//       <button
//         type="submit"
//         className=" bg-[#006164]  py-2 rounded-sm hover:bg-[#0c3031] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-lg uppercase px-5 font-medium font-roboto text-[16px] "
//       >
//         SUBMIT
//       </button>
//     </form>
//   );
// };

// export default BusinessForm;

import React, { useRef } from "react";
import emailjs from "@emailjs/browser";

const BusinessForm = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_h989g7f", "template_hp9tdzp", form.current, {
        publicKey: "XlKTiyJk5UK2YD27g",
      })
      .then(
        () => {
          console.log("SUCCESS!");
        },
        (error) => {
          console.log("FAILED...", error.text);
        }
      );
  };

  return (
    <form ref={form} onSubmit={sendEmail}>
      <h2
        data-aos="fade-up"
        className="text-[39px] font-barlow uppercase font-bold text-white"
        style={{ fontWeight: "500" }}
      >
        Contact Us
      </h2>
      {/* First Row */}
      <div className="flex flex-wrap gap-4 mb-4">
        {/* First Name */}
        <label className="block flex-1">
          <span className="text-white font-roboto capitalize text-[14px] font-medium">
            First Name
          </span>
          <input
            type="text"
            name="firstName"
            // value={formData.firstName}
            // onChange={handleChange}
            className={`mt-1 block w-full px-3 py-3 rounded-sm border-gray-300
            }`}
          />
          {/* {errors.firstName && (
            <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
          )} */}
        </label>

        {/* Last Name */}
        <label className="block flex-1">
          <span className="text-white font-roboto capitalize text-[14px] font-medium">
            Last Name
          </span>
          <input
            type="text"
            name="lastName"
            // value={formData.lastName}
            // onChange={handleChange}
            className={`mt-1 block w-full px-3 py-3 rounded-sm border-gray-300
            }`}
          />
          {/* {errors.lastName && (
            <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
          )} */}
        </label>
      </div>

      {/* Second Row */}
      <div className="flex flex-wrap gap-4 mb-4">
        {/* Company Name */}
        <label className="block flex-1">
          <span className="text-white font-roboto capitalize text-[14px] font-medium">
            Company Name
          </span>
          <input
            type="text"
            name="companyName"
            // value={formData.companyName}
            // onChange={handleChange}
            className={`mt-1 block w-full px-3 py-3 rounded-sm border-gray-300
            }`}
          />
          {/* {errors.companyName && (
            <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>
          )} */}
        </label>

        {/* Phone Number */}
        <label className="block flex-1">
          <span className="text-white font-roboto capitalize text-[14px] font-medium">
            Phone Number
          </span>
          <input
            type="text"
            name="phone"
            // value={formData.phone}
            // onChange={handleChange}
            className={`mt-1 block w-full px-3 py-3 rounded-sm border-gray-300
            }`}
          />
          {/* {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
          )} */}
        </label>
      </div>

      {/* Email Address */}
      <label className="block mb-3">
        <span className="text-white font-roboto capitalize text-[14px] font-medium">
          Email Address
        </span>
        <input
          type="email"
          name="email"
          // value={formData.email}
          // onChange={handleChange}
          className={`mt-1 block w-full px-3 py-3 rounded-sm border-gray-300
          }`}
        />
        {/* {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )} */}
      </label>
      {/* Business ID */}
      <label className="block mb-4">
        <span>Business ID or Registration No</span>
        <input
          type="text"
          name="businessId"
          // value={formData.businessId}
          // onChange={handleChange}
          className={`mt-1 w-full px-3 py-2 rounded-sm border-gray-300
          }`}
        />
        {/* {errors.businessId && (
          <p className="text-red-500 text-sm mt-1">{errors.businessId}</p>
        )} */}
      </label>
      {/* Business Type Dropdown */}
      <label className="block mb-3">
        <span className="text-white font-roboto capitalize text-[14px] font-medium">
          What type of business do you operate?
        </span>
        <select
          name="businessType"
          // value={formData.businessType}
          // onChange={handleChange}
          className={`mt-1 block font-roboto font-medium text-[#111827] w-full px-3 py-3 rounded-sm border-gray-300
          }`}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="food">Food Delivery Service</option>
          <option value="taxi">Taxi Service</option>
          <option value="other-delivery">Other Delivery Service</option>
          <option value="manufacturing">Manufacturing</option>
          <option value="other">Other</option>
        </select>
        {/* {errors.businessType && (
          <p className="text-red-500 text-sm mt-1">{errors.businessType}</p>
        )} */}
      </label>

      {/* Vehicle Type Dropdown */}
      <label className="block mb-3">
        <span className="text-white font-roboto  capitalize text-[14px] font-medium">
          What type of vehicle does your business use?
        </span>
        <select
          name="vehicleType"
          // value={formData.vehicleType}
          // onChange={handleChange}
          className={`mt-1 block font-roboto font-medium text-[#111827] w-full px-3 py-3 rounded-sm border-gray-300
          }`}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="car">Car</option>
          <option value="van">Van</option>
          <option value="motorcycle">Motorcycle/E-Scooter</option>
          <option value="bike">Bike</option>
          <option value="other">Other</option>
        </select>
        {/* {errors.vehicleType && (
          <p className="text-red-500 text-sm mt-1">{errors.vehicleType}</p>
        )} */}
      </label>

      {/* Language Preference Dropdown */}
      <label className="block mb-3">
        <span className="text-white font-roboto capitalize text-[14px] font-medium">
          Preferred Contact Language
        </span>
        <select
          name="language"
          // value={formData.language}
          // onChange={handleChange}
          className={`mt-1 block w-full font-roboto font-medium text-[#111827] px-3 py-3 rounded-sm border-gray-300
          }`}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="english">English</option>
          <option value="finnish">Finnish</option>
          <option value="urdu">Urdu/Hindi</option>
          <option value="punjabi">Punjabi</option>
          <option value="other">Other</option>
        </select>
      </label>

      {/* Submit Button */}
      <button
        type="submit"
        value="send"
        className=" bg-[#006164]  py-2 rounded-sm hover:bg-[#0c3031] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-lg uppercase px-5 font-medium font-roboto text-[16px] "
      >
        SUBMIT
      </button>
    </form>
  );
};

export default BusinessForm;
