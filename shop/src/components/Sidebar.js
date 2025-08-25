import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaCalendarAlt, FaUserFriends, FaEnvelope, FaCog, FaSignOutAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-full md:w-64 bg-blue-700 text-white h-screen p-4">
      <h2 className="text-2xl font-bold mb-6">Doctor Panel</h2>
      <ul className="space-y-4 text-sm md:text-base">
        <Link to={"/doctorDashboard"}><li className="flex items-center gap-2 mt-3 hover:underline"><FaHome /> Dashboard</li></Link>
        <Link to={"/appointments"}><li className="flex items-center gap-2 mt-3 hover:underline"><FaCalendarAlt /> Appointments</li></Link>
        <Link to={"/patientList"}><li className="flex items-center gap-2 mt-3 hover:underline"><FaUserFriends /> Patients</li></Link>
        <li className="flex items-center gap-2"><FaEnvelope /> Messages</li>
        <li className="flex items-center gap-2"><FaCog /> Settings</li>
        <Link to="/login" className="hover:underline" >
         <li className="flex items-center gap-2 mt-3"><FaSignOutAlt /> Logout</li></Link>
      </ul>
    </div>
  );
};

export default Sidebar;
