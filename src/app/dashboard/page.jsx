"use client";
import { useState, useEffect } from "react";
import { FaUsers, FaBuilding, FaHome, FaMoneyBillWave, FaCalendarAlt, FaExclamationTriangle } from "react-icons/fa";

export default function Dashboard() {
  // Example state placeholders (replace with Appwrite queries)
  const [stats, setStats] = useState({
    clients: 0,
    projects: 0,
    availableUnits: 0,
    rentedUnits: 0,
    monthlyRevenue: 0,
    totalRevenue: 0
  });

  const [overduePayments, setOverduePayments] = useState([]);
  const [upcomingPayments, setUpcomingPayments] = useState([]);
  const [recentClients, setRecentClients] = useState([]);
  const [recentContracts, setRecentContracts] = useState([]);
  const [recentPayments, setRecentPayments] = useState([]);

  useEffect(() => {
    // Here you'll fetch data from Appwrite
    // Example: setStats({ clients: 12, projects: 4, ... });
  }, []);

  return (
    <div className= "w-full h-full bg-gray-100 p-6 space-y-6 overflow-x-hidden">
      
      {/* ===== TOP KPIs ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard title="Clients" value={stats.clients} icon={<FaUsers />} />
        <KpiCard title="Projects" value={stats.projects} icon={<FaBuilding />} />
        <KpiCard title="Available Units" value={stats.availableUnits} icon={<FaHome />} />
        <KpiCard title="Rented Units" value={stats.rentedUnits} icon={<FaHome />} />
        <KpiCard title="Monthly Revenue" value={`$${stats.monthlyRevenue}`} icon={<FaMoneyBillWave />} />
        <KpiCard title="Total Revenue" value={`$${stats.totalRevenue}`} icon={<FaMoneyBillWave />} />
      </div>

      {/* ===== PAYMENTS & ALERTS ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DataCard title="Overdue Payments" icon={<FaExclamationTriangle />} data={overduePayments} />
        <DataCard title="Upcoming Payments" icon={<FaCalendarAlt />} data={upcomingPayments} />
      </div>

      {/* ===== RECENT ACTIVITY ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <DataCard title="Recent Clients" data={recentClients} />
        <DataCard title="Recent Contracts" data={recentContracts} />
        <DataCard title="Recent Payments" data={recentPayments} />
      </div>

    </div>
  );
}

// === KPI Card Component ===
function KpiCard({ title, value, icon }) {
  return (
    <div className="bg-white px-10 py-4  rounded-xl shadow flex items-center space-x-4">
      <div className="text-2xl text-green-500">{icon}</div>
      <div>
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <p className="text-xl font-bold">{value}</p>
      </div>
    </div>
  );
}

// === Data Card Component ===
function DataCard({ title, icon, data }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow">
      <div className="flex items-center space-x-2 mb-3">
        {icon && <div className="text-green-500">{icon}</div>}
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {data.length > 0 ? (
        <ul className="space-y-2">
          {data.map((item, idx) => (
            <li key={idx} className="text-sm border-b pb-1">{item}</li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-400 text-sm">No data available</p>
      )}
    </div>
  );
}
