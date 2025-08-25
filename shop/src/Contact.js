import React from "react";
import './App.js';
import Navbar from "./Navbar.js";

const Contact = () => {
  return (
    <>
   <Navbar />
    <div className="text-center mt-10">
      <h1 className="text-4xl font-sm text-green-600">Contact Us</h1>
      <p className="mt-4 text-lg text-gray-700">For inquiries, please email us at <a href="mailto:docpulse@gmail.com" className="text-blue-500">docpulse@gmail.com</a></p>
        <p className="mt-2 text-lg text-gray-700">Or call us at <a href="tel:+1234567890" className="text-blue-500">+1234567890</a></p>
    </div></>
  );    
}
export default Contact;