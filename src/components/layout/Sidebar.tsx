import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  LayoutDashboard, User, Activity, Brain, Stethoscope, Salad,
  Dumbbell, CalendarCheck, FileText, Award, ShieldCheck, Bell,
  LogOut, ChevronLeft, ChevronRight, Heart, Settings
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useGetMe } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { useGetNotifications } from "@workspace/api-client-react";

const navItems = [
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { path: "/profile", label: "Health Profile", icon: User },
  { path: "/symptoms", label: "Symptom Checker", icon: Brain },
  { path: "/risk", label: "Risk Prediction", icon: ShieldCheck },
  { path: "/nutrition", label: "Nutrition", icon: Salad },
  { path: "/fitness", label: "Fitness", icon: Dumbbell },
  { path: "/doctors", label: "Doctors", icon: Stethoscope },
  { path: "/appointments", label: "Appointments", icon: CalendarCheck },
  { path: "/reports", label: "Reports & QR", icon: FileText },
  { path: "/achievements", label: "Achievements", icon: Award },
];

const adminItems = [
  { path: "/admin", label: "Admin Dashboard", icon: Settings },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [location] = useLocation();
  const { logout } = useAuth();
  const { data: me } = useGetMe();
  const { data: notifications } = useGetNotifications();

  const unread = notifications?.filter(n => !n.read).length ?? 0;

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="relative flex flex-col h-screen border-r border-white/5 overflow-hidden shrink-0"
      style={{ background: "linear-gradient(180deg, rgba(10,15,28,0.98) 0%, rgba(8,12,24,0.99) 100%)" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-white/5">
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
            <Heart className="w-5 h-5 text-white" />
          </div>
          <div className="absolute -inset-1 rounded-xl opacity-30 blur-sm"
            style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }} />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-sm font-bold text-white tracking-wide">BioConnect</p>
              <p className="text-[10px] font-medium" style={{ color: "#00D4AA" }}>AI HEALTH PLATFORM</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto scrollbar-none">
        {navItems.map(({ path, label, icon: Icon }) => {
          const active = location === path || location.startsWith(path + "/");
          return (
            <Link key={path} href={path}>
              <motion.div
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                data-testid={`nav-${label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 group ${
                  active
                    ? "text-white"
                    : "text-white/50 hover:text-white/80"
                }`}
                style={active ? {
                  background: "linear-gradient(135deg, rgba(0,212,170,0.15), rgba(0,184,217,0.08))",
                  borderLeft: "2px solid #00D4AA",
                } : {}}
              >
                {active && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: "linear-gradient(135deg, rgba(0,212,170,0.1), rgba(0,184,217,0.05))" }}
                  />
                )}
                <Icon className={`w-4.5 h-4.5 shrink-0 ${active ? "text-[#00D4AA]" : ""}`} size={18} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-sm font-medium truncate"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          );
        })}

        {me?.role === "admin" && (
          <>
            <div className="px-3 py-2">
              {!collapsed && <p className="text-[10px] font-semibold text-white/20 uppercase tracking-widest">Admin</p>}
            </div>
            {adminItems.map(({ path, label, icon: Icon }) => {
              const active = location === path;
              return (
                <Link key={path} href={path}>
                  <motion.div
                    whileHover={{ x: 3 }}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
                      active ? "text-white" : "text-white/50 hover:text-white/80"
                    }`}
                    style={active ? { background: "rgba(124,58,237,0.15)", borderLeft: "2px solid #7C3AED" } : {}}
                  >
                    <Icon size={18} className={active ? "text-[#7C3AED]" : ""} />
                    {!collapsed && <span className="text-sm font-medium">{label}</span>}
                  </motion.div>
                </Link>
              );
            })}
          </>
        )}
      </nav>

      {/* User footer */}
      <div className="border-t border-white/5 p-3 space-y-1">
        <Link href="/notifications">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-white/50 hover:text-white/80 transition-colors">
            <div className="relative">
              <Bell size={18} />
              {unread > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ background: "#00D4AA", color: "#0A0F1C" }}>
                  {unread}
                </span>
              )}
            </div>
            {!collapsed && <span className="text-sm font-medium">Notifications</span>}
          </div>
        </Link>

        {me && !collapsed && (
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0"
              style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)", color: "#0A0F1C" }}>
              {me.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{me.name}</p>
              <p className="text-[10px] text-white/40 truncate">{me.email}</p>
            </div>
          </div>
        )}

        <button
          onClick={logout}
          data-testid="button-logout"
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/40 hover:text-red-400 transition-colors"
        >
          <LogOut size={18} />
          {!collapsed && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>

      {/* Collapse button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        data-testid="button-collapse-sidebar"
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors z-10"
        style={{ background: "rgba(10,15,28,0.9)", border: "1px solid rgba(255,255,255,0.1)" }}
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.aside>
  );
}
