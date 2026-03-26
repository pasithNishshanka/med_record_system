import React from "react";
import AdminLayout from "../components/AdminLayout";
import { UserPlus, Search, Filter, MoreVertical, Pencil, Plus } from "lucide-react";

export default function DoctorManagement() {
  const doctors = [
    {
      initials: "SA",
      initialColor: "bg-blue-100 text-blue-600",
      name: "Dr. Sarah Al-Farsi",
      id: "ID: #DOC-9082",
      department: "Cardiology",
      specialty: "Interventional Cardio",
      vitals: 85,
      vitalColor: "bg-primary",
      status: "ACTIVE",
      statusColor: "bg-primary/10 text-primary",
    },
    {
      initials: "JM",
      initialColor: "bg-indigo-100 text-indigo-600",
      name: "Dr. Julian Markov",
      id: "ID: #DOC-1124",
      department: "Neurology",
      specialty: "Neurosurgery",
      vitals: 92,
      vitalColor: "bg-gray-700",
      status: "ACTIVE",
      statusColor: "bg-primary/10 text-primary",
    },
    {
      initials: "EL",
      initialColor: "bg-red-100 text-red-500",
      name: "Dr. Elena Lopez",
      id: "ID: #DOC-4450",
      department: "Pediatrics",
      specialty: "Neonatology",
      vitals: 40,
      vitalColor: "bg-gray-300",
      status: "DEACTIVE",
      statusColor: "bg-error/10 text-error",
    },
    {
      initials: "RC",
      initialColor: "bg-purple-100 text-purple-600",
      name: "Dr. Robert Chen",
      id: "ID: #DOC-6721",
      department: "Oncology",
      specialty: "Radiotherapy",
      vitals: 77,
      vitalColor: "bg-primary",
      status: "ACTIVE",
      statusColor: "bg-primary/10 text-primary",
    },
  ];

  return (
    <AdminLayout activePage="doctors" title="Clinical Precision">
      {/* Breadcrumbs and Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="text-[10px] font-bold text-primary tracking-wider uppercase mb-3 flex items-center gap-2">
            <span className="text-gray-400">PORTAL</span> / DOCTOR MANAGEMENT
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Physician Directory
          </h1>
          <p className="text-gray-500 font-medium mt-1 w-[600px] leading-relaxed">
            Efficiently manage hospital staff credentials, clinical assignments, and active status for the entire medical facility.
          </p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-semibold shadow-sm transition-colors text-sm">
          <UserPlus size={18} />
          Register New Doctor
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
        {/* Search and Filters Bar */}
        <div className="p-4 flex gap-4 border-b border-gray-100 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Filter by name, ID, or specialization..." 
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/20 placeholder-gray-400 font-medium transition-all"
            />
          </div>
          <select className="bg-gray-50 border border-gray-100 text-gray-600 text-sm rounded-lg px-4 py-2 focus:outline-none font-medium appearance-none min-w-[160px]">
            <option>All Departments</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Pediatrics</option>
            <option>Oncology</option>
          </select>
          <button className="p-2 border border-gray-100 bg-gray-50 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
            <Filter size={18} />
          </button>
        </div>

        {/* Table Head */}
        <div className="grid grid-cols-6 gap-4 py-3 px-6 bg-gray-50 border-b border-gray-100 text-[10px] font-bold text-gray-400 tracking-wider">
          <div className="col-span-2">PRACTITIONER</div>
          <div>DEPARTMENT</div>
          <div>SPECIALIZATION</div>
          <div>VITALS INDEX</div>
          <div className="text-center">STATUS</div>
          <div className="text-right pr-2">ACTIONS</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-gray-50">
          {doctors.map((doc, idx) => (
            <div key={idx} className="grid grid-cols-6 gap-4 py-4 px-6 items-center hover:bg-gray-50/50 transition-colors">
              <div className="col-span-2 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${doc.initialColor}`}>
                  {doc.initials}
                </div>
                <div>
                  <div className="font-bold text-sm text-gray-900 leading-tight flex items-center gap-2">
                    {doc.name}
                  </div>
                  <div className="text-[11px] font-semibold text-gray-400 mt-0.5">{doc.id}</div>
                </div>
              </div>
              <div className="text-sm font-semibold text-gray-600">{doc.department}</div>
              <div className="text-sm font-semibold text-gray-500 w-[140px] leading-tight pr-4">{doc.specialty}</div>
              <div className="flex items-center gap-3">
                <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div className={`h-1.5 rounded-full ${doc.vitalColor}`} style={{ width: `${doc.vitals}%` }}></div>
                </div>
                <span className="text-xs font-bold text-gray-500">{doc.vitals}%</span>
              </div>
              <div className="flex justify-center">
                <span className={`text-[9px] font-extrabold px-2.5 py-1 rounded-full tracking-wider ${doc.statusColor}`}>
                  {doc.status}
                </span>
              </div>
              <div className="flex items-center justify-end gap-1">
                <button className="p-2 text-primary hover:bg-primary/5 rounded-lg transition-colors">
                  <Pencil size={16} />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <MoreVertical size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Pagination */}
      <div className="flex items-center justify-between mt-6 text-sm font-semibold text-gray-500 pr-[70px]">
        <div>Showing 1-4 of 124 physicians</div>
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-lg border border-gray-100 shadow-sm">
          <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 bg-transparent rounded-md">&lt;</button>
          <button className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded-md">1</button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-md">2</button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-md">3</button>
          <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 rounded-md">&gt;</button>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-white rounded-xl shadow-lg shadow-primary/30 flex items-center justify-center hover:bg-primary/90 transition-all hover:scale-105">
        <Plus size={24} />
      </button>

    </AdminLayout>
  );
}
