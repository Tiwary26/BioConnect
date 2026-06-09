import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetAdminStats, useGetAdminUsers, useGetAdminDoctors } from "@workspace/api-client-react";
import { Users, Stethoscope, Calendar, Activity, TrendingUp, BarChart2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

const COLORS = ["#00D4AA", "#00B8D9", "#7C3AED", "#F59E0B", "#EF4444"];

export default function Admin() {
  const { data: stats, isLoading } = useGetAdminStats();
  const { data: users } = useGetAdminUsers();
  const { data: doctors } = useGetAdminDoctors();

  const statCards = stats ? [
    { icon: Users, label: "Total Users", value: stats.totalUsers, color: "#00D4AA", delta: "+12%" },
    { icon: Stethoscope, label: "Doctors", value: stats.totalDoctors, color: "#00B8D9", delta: "+3" },
    { icon: Calendar, label: "Appointments", value: stats.totalAppointments, color: "#7C3AED", delta: "+8%" },
    { icon: Activity, label: "Avg Health Score", value: stats.averageHealthScore, color: "#F59E0B", delta: "+2pts" },
  ] : [];

  return (
    <Layout>
      <div className="p-6 max-w-7xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">Admin Dashboard</h1>
          <p className="text-white/40 text-sm">Platform overview and management</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {isLoading ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />) :
           statCards.map(({ icon: Icon, label, value, color, delta }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
              className="glass-card rounded-2xl p-5" data-testid={`admin-stat-${label.toLowerCase().replace(/\s+/g, "-")}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${color}15` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ background: "rgba(0,212,170,0.1)", color: "#00D4AA" }}>{delta}</span>
              </div>
              <p className="text-3xl font-black text-white">{value}</p>
              <p className="text-white/40 text-sm">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* User growth */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4 flex items-center gap-2"><TrendingUp size={18} style={{ color: "#00D4AA" }} /> User Growth</h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={stats?.userGrowth ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "rgba(10,15,28,0.9)", border: "1px solid rgba(0,212,170,0.2)", borderRadius: 12, color: "white" }} />
                <Bar dataKey="count" fill="#00D4AA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Appointments by type */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4 flex items-center gap-2"><BarChart2 size={18} style={{ color: "#7C3AED" }} /> Appointments by Type</h2>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={180} height={180}>
                <PieChart>
                  <Pie data={stats?.appointmentsByType ?? []} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="count" nameKey="type">
                    {(stats?.appointmentsByType ?? []).map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "rgba(10,15,28,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, color: "white" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {(stats?.appointmentsByType ?? []).map((item, i) => (
                  <div key={item.type ?? i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm" style={{ background: COLORS[i] }} />
                    <span className="text-white/60 text-sm capitalize">{(item.type ?? "").replace(/_/g, " ")}</span>
                    <span className="text-white font-bold text-sm ml-auto">{item.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Users table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
          <h2 className="text-white font-bold mb-4">Recent Users</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-white/30 text-xs uppercase tracking-wider border-b border-white/5">
                  <th className="pb-3 text-left">User</th>
                  <th className="pb-3 text-left">Email</th>
                  <th className="pb-3 text-left">Role</th>
                  <th className="pb-3 text-left">Health Score</th>
                  <th className="pb-3 text-left">Joined</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(users ?? []).slice(0, 8).map(u => (
                  <tr key={u.id} className="text-white/70" data-testid={`user-row-${u.id}`}>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
                          style={{ background: "rgba(0,212,170,0.15)", color: "#00D4AA" }}>
                          {u.name.charAt(0)}
                        </div>
                        <span className="text-white font-medium">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-white/40 text-xs">{u.email}</td>
                    <td className="py-3"><span className={`px-2 py-0.5 rounded text-xs font-medium ${u.role === "admin" ? "text-[#7C3AED]" : "text-white/50"}`} style={{ background: u.role === "admin" ? "rgba(124,58,237,0.1)" : "rgba(255,255,255,0.05)" }}>{u.role}</span></td>
                    <td className="py-3"><span className="text-[#00D4AA] font-bold">{u.healthScore ?? "—"}</span></td>
                    <td className="py-3 text-white/30 text-xs">{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
