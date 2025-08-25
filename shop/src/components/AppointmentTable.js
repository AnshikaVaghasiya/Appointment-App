import React, { useEffect, useState } from "react";
import axios from "axios";

const AppointmentsTable = () => {
  const [todayAppointments, setTodayAppointments] = useState([]);
  const [upcomingAppointments, setUpcomingAppointments] = useState([]);
  const [loadingId, setLoadingId] = useState(null); 

  useEffect(() => {
    axios.get("http://localhost:5000/appointments")
      .then((res) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayList = [];
        const upcomingList = [];

        res.data.forEach((apt) => {
          const aptDate = new Date(apt.appointmentDate);
          aptDate.setHours(0, 0, 0, 0);

          if (aptDate.getTime() === today.getTime()) {
            todayList.push(apt);
          } else if (aptDate > today) {
            upcomingList.push(apt);
          }
        });

        todayList.sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));
        upcomingList.sort((a, b) => new Date(a.appointmentDate) - new Date(b.appointmentDate));

        setTodayAppointments(todayList);
        setUpcomingAppointments(upcomingList);
      })
      .catch((err) => console.error("Error fetching appointments:", err));
  }, []);

  // Handle Confirm Button Click
  const handleConfirm = async (id) => {
    try {
      setLoadingId(id); // Show loading on clicked button
      await axios.put(`http://localhost:5000/appointments/${id}/confirm`);
      setTodayAppointments((prev) =>
        prev.map((apt) =>
          apt._id === id ? { ...apt, status: "Confirmed" } : apt
        )
      );
    } catch (err) {
      console.error("Error confirming appointment:", err);
    } finally {
      setLoadingId(null);
    }
  };

  const AppointmentBox = ({ title, appointments, color, showConfirm }) => (
    <div className="flex-1 bg-white p-4 rounded-lg border border-gray-200 min-w-[300px]">
      <h2 className={`text-xl font-bold mb-4 text-${color}-600`}>{title}</h2>
      {appointments.length === 0 ? (
        <p className="text-gray-500 text-center">No {title.toLowerCase()}</p>
      ) : (
        <table className="w-full table-auto border">
          <thead className={`bg-${color}-100 text-left`}>
            <tr>
              <th className="p-2">Full Name</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Gender</th>
              <th className="p-2">Appointment For</th>
              <th className="p-2">Date</th>
              <th className="p-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-2">{apt.firstname} {apt.surname}</td>
                <td className="p-2">{apt.mobile}</td>
                <td className="p-2">{apt.gender}</td>
                <td className="p-2">{apt.appointmentType}</td>
                <td className="p-2">{apt.appointmentDate}</td>
                <td className="p-2">
                  {apt.status === "Confirmed" ? (
                    <span className="text-green-600 font-semibold">Confirmed</span>
                  ) : showConfirm ? (
                    <button
                      onClick={() => handleConfirm(apt._id)}
                      className={`px-3 py-1 text-white rounded ${
                        loadingId === apt._id
                          ? "bg-blue-400 animate-pulse cursor-wait"
                          : "bg-blue-600 hover:bg-blue-700"
                      }`}
                      disabled={loadingId === apt._id}
                    >
                      {loadingId === apt._id ? "Confirming..." : "Confirm"}
                    </button>
                  ) : (
                    <span className="text-yellow-500">Pending</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="flex flex-col lg:flex-col gap-5 mt-5 justify-between items-stretch p-1">
      <AppointmentBox title="Today's Appointments" appointments={todayAppointments} color="blue"   showConfirm={true} />
      <AppointmentBox title="Upcoming Appointments" appointments={upcomingAppointments} color="blue"   showConfirm={false} />
    </div>
  );
};

export default AppointmentsTable;