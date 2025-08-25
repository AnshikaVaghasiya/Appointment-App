import React from "react";
import Navbar from "./Navbar";
import './App.js';

const Form = () => {
    return (
        <>
        <Navbar />
    <div>
      <form >
        <div className="md:hidden block mt-1 w-2/3 md:w-1/2 mx-auto border border-gray-300 p-3 rounded-lg">
        <div className="text-center text-sm md:text-2xl font-bold text-blue-700 mb-1 md:mb-2">Book your Appointment</div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Name <span className="text-red-600">*</span></div>
                <div className="flex grid-col sm:grid:col text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">
                <input
                  type="text" 
                  name="firstname"
                  placeholder="First Name"
                  // value={formData.firstname}
                  // onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
                <input
                  type="text"
                  name="surname"
                  placeholder="Surname"
                  // value={formData.surname}
                  // onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mt-2 md:mb-1">Mobile Number <span className="text-red-600">*</span></div>
              <input type="tel" 
                name="mobile"
                placeholder="Mobile Number"   
                // value={formData.mobile}
                // onChange={handleChange}
                className="w-full p-1 md:p-2 border text-[8px] md:text-[16px] border-gray-300 rounded"
                required
              />
              <div className="block md:text-[16px] text-[8px]  md:mt-3 md:mb-2 mt-2 mb-1 font-medium">
                {" "}
                Date of Birth <span className="text-red-600">*</span>
              </div>
              <div className="flex grid-col sm:grid-col md:text-sm text-[8px]  gap-3 mb-2">
                <select
                  name="date"
                  // value={formData.date}
                  // onChange={handleChange}
                  className="w-full sm:w-1/3 p-1 md:p-2 border border-gray-300 rounded"
                  required
                >
                  <option value="">Day</option>
                  {Array.from({ length: 31 }, (_, i) => (
                    <option key={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <select
                  name="month"
                  // value={formData.month}
                  // onChange={handleChange}
                  className="w-full sm:w-1/3 p-1 md:p-2 border border-gray-300 rounded"
                  required
                >
                  <option value="">Month</option>
                  {[
                    "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug",
                    "Sep", "Oct", "Nov", "Dec" ].map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
                <select
                  name="year"
                  // value={formData.year}
                  // onChange={handleChange}
                  className="w-full sm:w-1/3 p-1 md:p-2 border border-gray-300 rounded"
                  required
                >
                  <option value="">Year</option>
                  {Array.from({ length: 100 }, (_, i) => 2025 - i).map((y) => (
                    <option key={y}>{y}</option>
                  ))} 
                </select>
              </div>

              <div className="block md:text-[16px] text-[8px] mb-1 md:mt-3 md:mb-2 sm:text-base font-medium">
                Gender <span className="text-red-600">*</span>
              </div>
              <div className="flex grid-col sm:grid-col text-[8px] sm:text-base gap-2 mb-1 ">
                {[" Female", " Male", " Custom"].map((g) => (
                  <label
                    key={g}
                    className="w-full sm:w-1/3 gap-2 p-1 cursor-pointer border border-gray-300 rounded"
                  >
                    <input
                      type="radio" 
                      className="w-2 h-2 md:w-3 md:h-3 text-blue-600 bg-gray-100 border-gray-300 focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
                      name="gender"
                      value={g}
                      // onChange={handleChange}
                    />
                    {g}
                  </label>
                ))}
              </div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 md:mb-1">Email <span className="text-red-600">*</span></div>
              <input
                type="email"
                name="email"
                placeholder="Mobile number or email"
                className="w-full p-1 md:p-2 md:mt-2 md:mb-2 mb-0.5 border text-[8px] sm:text-base border-gray-300 rounded"
              />
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Address <span className="text-red-600">*</span></div>
              <div className="flex grid-col sm:grid:col text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">
                <input
                  type="text" 
                  name="address"
                  placeholder="Address"
                  // value={formData.firstname}
                  // onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="flex grid-col sm:grid:col text-[8px] md:text-[16px] sm:text-base gap-2 mt-2 mb-1">
                <input
                  type="text" 
                  name="City"
                  placeholder="City"
                  // value={formData.firstname}
                  // onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
                <input
                  type="text"
                  name="Country"
                  placeholder="Country"
                  // value={formData.surname}
                  // onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mt-2 md:mb-2">Select which appointment type(s) you require <span className="text-red-600">*</span></div>
              <select
                name="doctor"
                placeholder="Select appointment type"
                // value={formData.doctor}
                // onChange={handleChange}
                className="w-full p-1 md:p-2 text-[8px] border border-gray-300 rounded mb-1"
                required  
              >
                <option value="">Select Appointment Type</option>
                {["Heart checkup", "Eye checkup", "Hearing Test", "Cervix checkup", "Pregnancy Consultation",
                  "General checkup", "Dental checkup", "Skin checkup", "Neurology checkup", "Orthopedic checkup",
                  "Gastroenterology checkup", "Urology checkup", "Psychiatry consultation", "Pediatrics consultation"
                ].map((doc) => (
                  <option key={doc} value={doc}>{doc}</option>
                ))}
              </select>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Appointment Date <span className="text-red-600">*</span> </div>
              <input
                type="date"
                name="appointmentDate"
                // value={formData.appointmentDate}
                // onChange={handleChange}
                className="w-full p-1 md:p-2 border text-[8px] border-gray-300 rounded mb-2"
                required
              />
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Message</div>
              <textarea
                name="message"
                placeholder="Your message"
                // value={formData.message}
                // onChange={handleChange}
                className="w-full p-1 text-[8px] md:p-2 border border-gray-300 rounded mb-2"
                rows="2 md:rows-4" 
              ></textarea>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">{'Upload Prescription (If Any)'}</div>
              <input  
                type="file"
                name="prescription"
                // onChange={handleFileChange}
                className="w-full p-1 text-[8px] md:p-2 border border-gray-300 rounded mb-2"
                accept=".jpg, .jpeg, .png, .pdf"
              />
        
              <button
                type="submit"
                className="block mx-auto w-2/5 md:w-2/4 md:p-2 md:text-[18px] sm:w-1/2 bg-green-600 text-white text-[8px] sm:text-base font-bold p-1 rounded-lg hover:text-slate-200 transition-colors"
              >
                {" "}Submit{" "}
              </button>
              </div>
            </form>
            <footer className="text-center text-sm mt-4 mb-2">
              <p className="text-gray-500">© 2023 docpulse. All rights reserved.</p>
            </footer>
    </div>
        </>
    );
}
export default Form;