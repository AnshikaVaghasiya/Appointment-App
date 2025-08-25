import React, { useEffect, useState } from "react";
import axios from "axios";

const DashboardCards = () => {
  const [counts, setCounts] = useState({
    todayAppointments: 0,
    todayPending: 0,
    upcomingAppointments: 0,
    totalPatients: 0,
  });

  useEffect(() => {
    axios.get("http://localhost:5000/appointments")
      .then((res) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        let todayAppointments = 0;
        let todayPending = 0;
        let upcomingAppointments = 0;
        let uniquePatients = new Set();

        res.data.forEach((apt) => {
          const aptDate = new Date(apt.appointmentDate);
          aptDate.setHours(0, 0, 0, 0);

          // Unique patient tracking
          uniquePatients.add(apt.email); // or apt.firstname + apt.surname

          if (aptDate.getTime() === today.getTime()) {
            todayAppointments++;
            if (apt.status !== "Confirmed") {
              todayPending++;
            }
          } else if (aptDate > today) {
            upcomingAppointments++;
          }
        });

        setCounts({
          todayAppointments,
          todayPending,
          upcomingAppointments,
          totalPatients: uniquePatients.size,
        });
      })
      .catch((err) => console.error("Error fetching appointments:", err));
  }, []);

  const cards = [
    { label: "Today’s Appointments", value: counts.todayAppointments },
    { label: "Today’s Pending", value: counts.todayPending },
    { label: "Upcoming Appointments", value: counts.upcomingAppointments },
    { label: "Total Patient", value: counts.totalPatients },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {cards.map((card, index) => (
        <div key={index} className="bg-white p-4 shadow rounded text-center">
          <h4 className="text-gray-500 text-sm">{card.label}</h4>
          <p className="text-2xl font-bold text-blue-600">{card.value}</p>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
