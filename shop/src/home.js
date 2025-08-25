import Navbar from "./Navbar";
import './App.js';
import { Link, useNavigate } from "react-router-dom";

import { useState, useEffect } from "react";

const Home = () => {
  const [formData, setFormData] = useState({
    firstname: '',
    surname: '',
    mobile: '',
    date: '',
    month: '',
    year: '',
    gender: '',
    email: '',
    address: '',
    city: '',
    country: '',
    appointmentType: '',
    appointmentDate: '',
    message: '',
    prescription: null,
  });
   
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if(file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({
          ...formData,
          prescription: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
    const res = await fetch('http://localhost:5000/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData), // formData must have all required fields
    });
    const data = await res.json();
    if (res.ok) {
      alert('Appointment booked!');
    } else {
      alert('Error: ' + data.error);
    }
  } catch (err) {
    alert('Network error: ' + err.message);
  }
};
  const onClick = (e) => {
    console.log("Form Opened");
    e.preventDefault();
    navigate("./Form"); 
};


  return (
    <>
    <Navbar />
    <div>
      <div className="text-center bg-blue-600 mt-0">
        <h1 className="md:text-[40px] font-medium font-serif text-xl md:font-sm text-white p-10 md:p-36">Online Doctor Appointment App</h1>
      </div>
      <div className="text-center justify-center md:mt-10 mt-7">
        <h2 className="md:text-3xl text-sm font-semibold text-blue-700">Doctor Appointment Booking App for Patients</h2>
        <img src="meet-my-doctor.png" alt="Doctor Appointment" className="mt-4 p-3 w-5/6 md:pl-60 pl-12" />
      </div>
      <div className="text-center mt-10">
        <Link to="/Form" >
        <button type="button" 
        onClick={onClick} 
        className="block md:hidden mx-auto w-2/5 md:w-2/4 md:p-2 md:text-[18px] sm:w-1/2 bg-green-600 text-white text-[8px] sm:text-base font-bold p-1 rounded-lg hover:text-slate-200 transition-colors">
          {" "}Book Appointment{" "}
        </button></Link>
      </div>
      <form  onSubmit={handleSubmit}>
        <div className="hidden md:block mt-1 w-2/3 md:w-1/2 mx-auto border bg-white border-gray-300 p-4 rounded-lg">
        <div className="text-center text-sm md:text-2xl font-bold text-blue-700 mb-2">Book your Appointment</div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Name <span className="text-red-600">*</span></div>
                <div className="flex grid-col sm:grid:col text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">
                <input
                  type="text" 
                  name="firstname"
                  placeholder="First Name"
                  value={formData.firstname}
                  onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
                <input
                  type="text"
                  name="surname"
                  placeholder="Surname"
                  value={formData.surname}
                  onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mt-2 mb-1">Mobile Number <span className="text-red-600">*</span></div>
              <input type="tel" 
                name="mobile"
                placeholder="Mobile Number"   
                value={formData.mobile}
                onChange={handleChange}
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
                  value={formData.date}
                  onChange={handleChange}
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
                  value={formData.month}
                  onChange={handleChange}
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
                  value={formData.year}
                  onChange={handleChange}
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
                      onChange={handleChange}
                    />
                    {g}
                  </label>
                ))}
              </div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Email <span className="text-red-600">*</span></div>
              <input
                type="email"
                name="email"
                placeholder="Mobile number or email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-1 md:p-2 md:mt-2 md:mb-2 mb-0.5 border text-[8px] sm:text-base border-gray-300 rounded"
              />
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Address <span className="text-red-600">*</span></div>
              <div className="flex grid-col sm:grid:col text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">
                <input
                  type="text" 
                  name="address"
                  placeholder="Address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="flex grid-col sm:grid:col text-[8px] md:text-[16px] sm:text-base gap-2 mt-2 mb-1">
                <input
                  type="text" 
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full p-1 border border-gray-300 rounded"
                  required
                />
              </div>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mt-2 mb-2">Select which appointment type(s) you require <span className="text-red-600">*</span></div>
              <select
                name="appointmentType"
                placeholder="Select appointment type"
                value={formData.appointmentType}
                onChange={handleChange}
                className="w-full p-1 md:p-2 border border-gray-300 rounded mb-2"
                required  
              >
                <option value=""></option>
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
                value={formData.appointmentDate}
                onChange={handleChange}
                className="w-full p-1 md:p-2 border border-gray-300 rounded mb-2"
                required
              />
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">Message</div>
              <textarea
                name="message"
                placeholder="Your message"
                value={formData.message}
                onChange={handleChange}
                className="w-full p-1 md:p-2 border border-gray-300 rounded mb-2"
                rows="4"
              ></textarea>
              <div className="text-[8px] md:text-[16px] sm:text-base gap-2 mb-1">{'Upload Prescription (If Any)'}</div>
              <input  
                type="file"
                name="prescription"
                onChange={handleFileChange}
                className="w-full p-1 md:p-2 border border-gray-300 rounded mb-2"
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
    </div></>
  );
}
export default Home;