import { useState, useEffect, useRef } from "react";
import { FaBell } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const bellRef = useRef(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Fetch notifications
  useEffect(() => {
    fetch("http://localhost:5000/notifications/patient")
      .then((res) => res.json())
      .then((data) => setNotifications(data))
      .catch((err) => console.error("Failed to fetch notifications", err));
  }, []);

  // Mark as read handler
  const handleNotificationClick = async (id) => {
    try {
      await fetch(`http://localhost:5000/notifications/${id}/read`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      });

      setNotifications((prev) =>
        prev.map((n) => (n._id === id ? { ...n, isRead: true } : n))
      );
    } catch (error) {
      console.error("Error marking notification as read", error);
    }
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const toggleDropdown = () => setShowDropdown(!showDropdown);

  // Click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (bellRef.current && !bellRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="flex justify-between font-bold font-serif text-xl md:p-4 items-center p-1 md:pl-6 bg-white bg-opacity-20 text-violet-400 border border-gray-300 relative">
      <h1 className="text-green-500">docpulse</h1>

      <ul className="md:flex font-semibold cursor-pointer items-center text-sm space-x-4 mr-10 text-black text-opacity-70 hidden">
        <li className="transition duration-300 ease-in hover:text-slate-500 hover:text-lg hover:border p-1 hover:rounded-md hover:border-black">
          <a href="/">Home</a>
        </li>
        <li className="transition duration-300 ease-in hover:text-slate-500 hover:text-lg hover:border p-1 hover:rounded-md hover:border-black">
          <a href="/Contact">Contact Us</a>
        </li>
        <li className="transition duration-300 ease-in hover:text-slate-500 hover:text-lg hover:border p-1 hover:rounded-md hover:border-black">
          <a href="/About">About</a>
        </li>
      </ul>

      <div className="flex items-center space-x-3 mr-6">
        {/* Notification Bell */}
        <div ref={bellRef} className="relative hidden md:block">
          <button onClick={toggleDropdown} className="focus:outline-none relative">
            <FaBell className="text-2xl text-gray-800" />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification Dropdown */}
          {showDropdown && (
            <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 shadow-lg rounded-md z-10 max-h-60 overflow-y-auto">
              <div className="p-2 border-b font-thin text-md text-black bg-gray-100">Notifications</div>
              {notifications.length === 0 ? (
                <div className="p-3 text-gray-500 font-thin text-sm">No new notifications</div>
              ) : (
                notifications.map((note, idx) => (
                  <div
                    key={idx}
                    className={`p-3 text-sm border-b cursor-pointer ${
                      note.isRead ? "text-gray-400" : "text-gray-800 font-semibold"
                    }`}
                    onClick={() => handleNotificationClick(note._id)}
                  >
                    {note.message}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Login/Sign Up Button */}
        <div className="border p-2 cursor-pointer rounded-md text-sm hidden md:block text-white bg-green-600 hover:bg-white hover:border-spacing-2 hover:text-green-600">
          <a href="/login">Login/Sign Up</a>
        </div>
      </div>

      {/* Mobile Hamburger Menu */}
      <div className="md:hidden" onClick={toggleMenu}>
        <a className="text-4xl cursor-pointer text-green-700" href="#">
          &#8801;
        </a>
        {isOpen && (
          <ul className="absolute top-16 right-0 bg-white text-black text-sm shadow-lg rounded-md p-4 space-y-2 z-50">
            <li className="hover:text-slate-500 hover:underline">
              <a href="/">Home</a>
            </li>
            <li className="hover:text-slate-500 hover:underline">
              <a href="/Contact">Contact Us</a>
            </li>
            <li className="hover:text-slate-500 hover:underline">
              <a href="/About">About</a>
            </li>
            <li className="border transform translate-x-1 p-2 rounded-md text-white bg-green-600 hover:bg-white hover:border-spacing-2 hover:text-green-600">
              <a href="/login">Login/Sign Up</a>
            </li>
          </ul>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
