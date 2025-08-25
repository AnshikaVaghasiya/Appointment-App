import React, { useEffect, useState } from "react";

const PatientList = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/appointments")
      .then((res) => res.json())
      .then((data) => {
        const sortedData = data.sort((a, b) => {
          const dateA = new Date(a.appointmentDate);
          const dateB = new Date(b.appointmentDate);
          return dateB - dateA;
        });
        setPatients(sortedData);
      })
      .catch((err) => console.error("Error fetching patient list", err));
  }, []);

  const today = new Date().toISOString().split("T")[0]; 

  const filteredPatients = patients.filter((p) => {
    const fullName = `${p.firstname} ${p.surname}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  return (
    <div className="bg-white p-4 rounded shadow mt-6">
    
      <h2 className="text-xl font-semibold mb-4">All Patients</h2>

      <input
        type="text"
        placeholder="Search by patient name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="mb-4 p-2 border border-gray-300 rounded w-full"
      />

      {filteredPatients.length === 0 ? (
        <p className="text-sm text-gray-500">No patients found.</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-2">Name</th>
              <th className="p-2">Gender</th>
              <th className="p-2">Mobile</th>
              <th className="p-2">Appointment Date</th>
              <th className="p-2">Appointment For</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient, index) => {
              // const isToday = patient.appointmentDate === today;
              return (
                <tr
                  key={index}
                  // className={`border-b ${isToday ? " font-semibold" : ""}`}
                >
                  <td className="p-2">{patient.firstname} {patient.surname}</td>
                  <td className="p-2">{patient.gender}</td>
                  <td className="p-2">{patient.mobile}</td>
                  <td className="p-2">{patient.appointmentDate}</td>
                  <td className="p-2">{patient.appointmentType}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PatientList;
