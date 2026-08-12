import React, { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  FaTachometerAlt,
  FaFutbol,
  FaTrophy,
  FaComments,
  FaSignOutAlt,
} from "react-icons/fa";

import MaidanLogo from "../../assets/Maidan_logo.png";

function UserSidebar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isMenuOpen]);

  const menuItems = [
    { name: "Dashboard", path: "/user-dashboard", icon: <FaTachometerAlt /> },
    { name: "Book Venue", path: "/user/book-venue", icon: <FaFutbol /> },
    {name: "My Bookings", path: "/user/my-bookings", icon: <FaTrophy />},
    { name: "Logout", path: "/logout", icon: <FaSignOutAlt /> },
    {name: "Home", path: "/",  icon: <FaSignOutAlt />},

  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-5 shadow-sm lg:hidden">
        <img src={MaidanLogo} alt="Maidan Logo" className="h-10 w-auto" />

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="rounded-md p-2 hover:bg-gray-100"
        >
          <span className="flex flex-col gap-1">
            <span
              className={`block h-0.5 w-6 bg-gray-700 transition-all duration-300 ${
                isMenuOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-gray-700 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-gray-700 transition-all duration-300 ${
                isMenuOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </header>

      {/* Overlay */}
      {isMenuOpen && (
        <div
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 top-16 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-16 right-0 bottom-0 z-50 flex w-72 flex-col border-l border-gray-200 bg-white shadow-xl transition-transform duration-300 ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } lg:top-0 lg:left-0 lg:right-auto lg:h-screen lg:translate-x-0 lg:border-r lg:border-l-0`}
      >
        {/* Desktop Header */}
        <div className="hidden border-b bg-gradient-to-r from-green-700 to-green-600 px-6 py-8 lg:block">
          <img src={MaidanLogo} alt="Maidan Logo" className="mx-auto h-16 rounded-lg bg-white p-2 shadow" />
          <h2 className="mt-4 text-center text-2xl font-bold text-white">User</h2>
          <p className="mt-1 text-center text-sm text-green-100">Sports Booking System</p>
        </div>

        {/* Mobile Header */}
        <div className="border-b border-gray-200 px-5 py-4 lg:hidden">
          <h2 className="text-lg font-bold text-gray-800">User</h2>
          <p className="text-sm text-gray-500">Sports Booking System</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl px-4 py-3 transition-all duration-200 ${
                      isActive
                        ? "bg-green-100 font-semibold text-green-700"
                        : "text-gray-700 hover:bg-gray-100 hover:text-green-700"
                    }`
                  }
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.name}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-200 p-5">
          <p className="text-center text-xs text-gray-500">
            © 2026 Sports Booking System
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-h-screen px-4 pt-20 pb-6 lg:ml-72 lg:px-8 lg:pt-8">
        <div className="min-h-[calc(100vh-7rem)] rounded-2xl bg-white p-5 shadow-sm lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default UserSidebar;