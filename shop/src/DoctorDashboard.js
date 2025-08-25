import React, { useEffect, useState } from "react";
import Topbar from "./components/Topbar";
import DashboardCards from "./components/DashboardCards";
import AppointmentsTable from "./components/AppointmentTable";
import PatientList from "./components/PatientList";
import DoctorNotification from "./components/DoctorNotifications";

const DoctorDashboard = () => {
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/notifications/doctor")
      .then((res) => res.json())
      .then((data) => setNotifications(data))
      .catch((err) => console.error("Error fetching notifications", err));
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
      <div className="flex-1">
        <Topbar
          unreadCount={unreadCount}
          toggleNotifications={() => setShowNotifications(!showNotifications)}
        />
        <div className="p-4">
          <DashboardCards />
          <AppointmentsTable />
          <PatientList />

          {showNotifications && (
            <DoctorNotification notifications={notifications} />
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
