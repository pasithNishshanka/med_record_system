import React from "react";
import AdminLayout from "../components/AdminLayout";
import {
  Stethoscope,
  BriefcaseMedical,
  UsersRound,
  CheckCircle2,
  UserX,
  Moon,
  TrendingUp,
  HelpCircle,
  LayoutDashboard
} from "lucide-react";

export default function AdminDashboard() {
  return (
    <AdminLayout activePage="dashboard">
      <div className="mb-8">
        <h2 className="text-3xl font-extrabold text-gray-800 tracking-tight">
          Clinical Precision Dashboard
        </h2>
        <p className="text-gray-500 font-medium mt-1">
          Monitoring hospital logistics and personnel performance for <span className="text-primary font-semibold">St. Mary's General.</span>
        </p>
      </div>

      {/* Doctor Metrics Section */}
      <div className="mb-8">
        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-700 mb-4">
          <Stethoscope size={20} className="text-primary" />
          Doctor Metrics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-primary/10 text-primary rounded-lg">
                <UsersRound size={20} />
              </div>
              <span className="text-[10px] font-bold text-gray-400 tracking-wider">TOTAL</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-primary tracking-tight mb-1">142</h4>
              <p className="text-sm font-semibold text-gray-500">Medical Doctors</p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-primary text-xs font-bold">
              <TrendingUp size={14} /> +4.2% Growth
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-success/10 text-success rounded-lg">
                <CheckCircle2 size={20} />
              </div>
              <span className="text-[10px] font-bold text-gray-400 tracking-wider">ON-DUTY</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-text-main tracking-tight mb-1">128</h4>
              <p className="text-sm font-semibold text-gray-500">Active Personnel</p>
            </div>
            <div className="mt-6">
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div className="bg-success h-1.5 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-error/10 text-error rounded-lg">
                <UserX size={20} />
              </div>
              <span className="text-[10px] font-bold text-gray-400 tracking-wider">OFF-DUTY</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-text-main tracking-tight mb-1">14</h4>
              <p className="text-sm font-semibold text-gray-500">On Leave / Inactive</p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-error text-xs font-bold">
              <HelpCircle size={14} /> Schedule Update Needed
            </div>
          </div>
        </div>
      </div>

      {/* Full Staff Metrics Section */}
      <div>
        <h3 className="flex items-center gap-2 text-lg font-bold text-gray-700 mb-4">
          <BriefcaseMedical size={20} className="text-gray-600" />
          Full Staff Metrics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 - Blue Background */}
          <div className="bg-primary rounded-2xl p-6 shadow-md border border-primary/90 flex flex-col justify-between text-white">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-white/20 text-white rounded-lg backdrop-blur-sm">
                <UsersRound size={20} />
              </div>
              <span className="text-[10px] font-bold text-blue-200 tracking-wider">TOTAL WORKFORCE</span>
            </div>
            <div>
              <h4 className="text-4xl font-black tracking-tight mb-1">856</h4>
              <p className="text-sm font-semibold text-blue-100">Total Hospital Staff</p>
            </div>
            <div className="mt-6 flex items-center gap-2">
              <span className="px-2.5 py-1 bg-white/20 rounded text-xs font-semibold backdrop-blur-sm">542 Nurses</span>
              <span className="px-2.5 py-1 bg-white/20 rounded text-xs font-semibold backdrop-blur-sm">314 Admin</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-gray-50 text-gray-600 rounded-lg">
                <CheckCircle2 size={20} />
              </div>
              <span className="text-[10px] font-bold text-gray-400 tracking-wider">ACTIVE</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-gray-800 tracking-tight mb-1">792</h4>
              <p className="text-sm font-semibold text-gray-500">Currently Present</p>
            </div>
            <div className="mt-6">
              <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                <div className="bg-gray-700 h-1.5 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 bg-gray-50 text-gray-400 rounded-lg">
                <Moon size={20} />
              </div>
              <span className="text-[10px] font-bold text-gray-400 tracking-wider">DEACTIVE</span>
            </div>
            <div>
              <h4 className="text-4xl font-black text-gray-800 tracking-tight mb-1">64</h4>
              <p className="text-sm font-semibold text-gray-500">Off-Duty / Leave</p>
            </div>
            <div className="mt-6 flex items-center gap-1.5 text-gray-400 text-xs font-bold">
              <LayoutDashboard size={14} /> Standard Operational Variance
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
