import React, { useEffect, useState } from "react";

const DoctorNotification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/notifications/doctor")
      .then((res) => res.json())
      .then((data) => setNotifications(data))
      .catch((err) => console.error("Error fetching notifications", err));
  }, []);

  return (
    <div className="bg-white p-4 rounded-md shadow-md mb-4">
      <h3 className="text-lg font-semibold mb-2">🔔 Notifications</h3>
      {notifications.length === 0 ? (
        <p className="text-sm text-gray-600">No new notifications.</p>
      ) : (
        <ul className="space-y-2">
          {notifications.map((note, i) => (
            <li key={i} className="bg-blue-50 p-2 rounded border border-blue-100">
              <p>{note.message}</p>
              <p className="text-xs text-gray-500">
                {new Date(note.createdAt).toLocaleString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DoctorNotification;
