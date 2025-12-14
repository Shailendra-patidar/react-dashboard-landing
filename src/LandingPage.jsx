import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Users, Activity, LayoutDashboard } from "lucide-react";

const chartData = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 700 },
  { month: "Mar", users: 600 },
  { month: "Apr", users: 1100 },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold">ProDashboard</h1>
        <button className="px-6 py-2 bg-indigo-600 rounded-xl hover:bg-indigo-700 transition">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 px-10 py-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-extrabold mb-6">
            Professional Analytics Dashboard
          </h2>
          <p className="text-slate-300 mb-8">
            Track users, performance, and business growth with a modern and
            interactive dashboard experience.
          </p>
          <button className="px-8 py-3 bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition">
            Launch App
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-slate-800 p-6 rounded-2xl shadow-2xl"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <XAxis dataKey="month" stroke="#cbd5e1" />
              <YAxis stroke="#cbd5e1" />
              <Tooltip />
              <Bar dataKey="users" fill="#6366f1" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </section>

      {/* Dashboard Stats */}
      <section className="px-10 pb-20 grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-2xl shadow-xl">
          <Users size={32} className="mb-4 text-indigo-400" />
          <h3 className="text-xl font-semibold">Active Users</h3>
          <p className="text-slate-400 text-lg">12,450+</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-2xl shadow-xl">
          <Activity size={32} className="mb-4 text-green-400" />
          <h3 className="text-xl font-semibold">System Health</h3>
          <p className="text-slate-400 text-lg">99.9% Uptime</p>
        </motion.div>

        <motion.div whileHover={{ scale: 1.05 }} className="bg-slate-800 p-6 rounded-2xl shadow-xl">
          <LayoutDashboard size={32} className="mb-4 text-pink-400" />
          <h3 className="text-xl font-semibold">Custom Reports</h3>
          <p className="text-slate-400 text-lg">Fully Configurable</p>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-slate-500">
        © 2025 ProDashboard. All rights reserved.
      </footer>
    </div>
  );
}
