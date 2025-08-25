import React, { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";

const Topbar = () => {
  const [appointments, setAppointments] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);

  // On mount, fetch all appointments and calculate new ones
  useEffect(() => {
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => {
        setAppointments(data);
        // Get the previously seen count from localStorage
        const seenCount = parseInt(localStorage.getItem("seenAppointmentCount") || "0", 10);
        const currentCount = data.length;

        const newCount = currentCount > seenCount ? currentCount - seenCount : 0;
        setNotificationCount(newCount);
      })
      .catch((err) => console.error("Error fetching appointments", err));
  }, []);
  const handleBellClick = () => {
    // Store the current appointment count as seen
    localStorage.setItem("seenAppointmentCount", appointments.length.toString());
    setNotificationCount(0);
  };

  return (
    <div className="w-full bg-white shadow px-4 py-3 flex justify-between items-center">
      <div className="text-xl font-semibold text-gray-700">Doctor Dashboard</div>
      <div className="flex items-center gap-6 relative">
        {/* 🔔 Notification Bell */}
        <div className="relative cursor-pointer" onClick={handleBellClick}>
          <FaBell className="text-xl text-gray-600" />
          {notificationCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {notificationCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
export default Topbar;