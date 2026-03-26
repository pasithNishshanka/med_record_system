import React from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Bell,
  HelpCircle,
  LayoutDashboard,
  Stethoscope,
  Users,
  Settings,
  LogOut,
  BriefcaseMedical,
} from "lucide-react";

export default function AdminLayout({ children, activePage, title }) {
  return (
    <div className="flex h-screen bg-bg-base font-sans text-text-main">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col justify-between overflow-y-auto">
        <div>
          {/* Logo */}
          <div className="h-20 flex items-center px-6 border-b border-transparent">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 text-primary flex items-center justify-center rounded-xl">
                <BriefcaseMedical size={20} />
              </div>
              <div>
                <h1 className="text-lg font-bold text-primary leading-tight">
                  HealthCenter
                </h1>
                <p className="text-[10px] font-semibold text-gray-400 tracking-wider">
                  ADMIN PORTAL
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-6 px-4 space-y-1">
            <Link
              to="/admin"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
                activePage === "dashboard"
                  ? "bg-primary/10 text-primary border-l-4 border-primary"
                  : "text-gray-500 hover:bg-bg-base ml-1"
              }`}
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
            <Link
              to="/doctors"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
                activePage === "doctors"
                  ? "bg-primary/10 text-primary border-l-4 border-primary"
                  : "text-gray-500 hover:bg-bg-base ml-1"
              }`}
            >
              <Stethoscope size={18} />
              Doctors
            </Link>
            <Link
              to="#"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
                activePage === "staff"
                  ? "bg-primary/10 text-primary border-l-4 border-primary"
                  : "text-gray-500 hover:bg-bg-base ml-1"
              }`}
            >
              <Users size={18} />
              Staff
            </Link>
            <Link
              to="#"
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
                activePage === "settings"
                  ? "bg-primary/10 text-primary border-l-4 border-primary"
                  : "text-gray-500 hover:bg-bg-base ml-1"
              }`}
            >
              <Settings size={18} />
              Settings
            </Link>
          </nav>
        </div>

        {/* Logout */}
        <div className="p-4">
          <Link
            to="/login"
            onClick={() => localStorage.removeItem("token")}
            className="flex items-center gap-3 px-3 py-2.5 text-gray-500 hover:bg-bg-base rounded-lg font-medium text-sm ml-1"
          >
            <LogOut size={18} />
            Logout
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white flex items-center justify-between px-8 border-b border-gray-200 shrink-0">
          <div className="flex items-center gap-6">
            {title && (
              <h2 className="text-xl font-bold text-gray-800 tracking-tight">
                {title}
              </h2>
            )}
            
            {/* Search */}
            <div className={`relative w-96 ${!title && "ml-0"}`}>
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search records..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder-gray-400"
              />
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-gray-400">
              <button className="hover:text-gray-600 transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border border-white"></span>
              </button>
              <button className="hover:text-gray-600 transition-colors">
                <HelpCircle size={20} />
              </button>
            </div>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-bold text-gray-800 leading-tight">
                  Admin User
                </p>
                <p className="text-[10px] font-bold text-gray-400 tracking-wider">
                  SUPER ADMIN
                </p>
              </div>
              <img
                src="https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff"
                alt="Admin"
                className="w-10 h-10 rounded-full shadow-sm"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8 relative">
          {children}
        </div>
      </main>
    </div>
  );
}
