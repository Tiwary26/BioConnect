import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetNotifications, useMarkNotificationRead, getGetNotificationsQueryKey } from "@workspace/api-client-react";
import { Bell, Calendar, Trophy, AlertTriangle, Info, Check, CheckCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";

const TYPE_ICONS: Record<string, any> = {
  appointment: Calendar,
  health_alert: AlertTriangle,
  reminder: Bell,
  achievement: Trophy,
  system: Info,
};

const TYPE_COLORS: Record<string, string> = {
  appointment: "#00D4AA",
  health_alert: "#EF4444",
  reminder: "#F59E0B",
  achievement: "#F59E0B",
  system: "#7C3AED",
};

export default function Notifications() {
  const queryClient = useQueryClient();
  const { data: notifications } = useGetNotifications();
  const markReadMutation = useMarkNotificationRead({
    mutation: {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetNotificationsQueryKey() }),
    },
  });

  const unread = notifications?.filter(n => !n.read) ?? [];
  const read = notifications?.filter(n => n.read) ?? [];

  return (
    <Layout>
      <div className="p-6 max-w-3xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">Notifications</h1>
            <p className="text-white/40 text-sm">{unread.length} unread notification{unread.length !== 1 ? "s" : ""}</p>
          </div>
          {unread.length > 0 && (
            <Button variant="outline" size="sm" className="border-white/10 text-white/60 hover:text-white"
              onClick={() => unread.forEach(n => markReadMutation.mutate({ id: n.id }))}
              data-testid="button-mark-all-read">
              <CheckCheck size={14} className="mr-1" /> Mark all read
            </Button>
          )}
        </motion.div>

        {/* Unread */}
        {unread.length > 0 && (
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Unread</p>
            <div className="space-y-2">
              {unread.map((n, i) => {
                const Icon = TYPE_ICONS[n.type] || Bell;
                const color = TYPE_COLORS[n.type] || "#00D4AA";
                return (
                  <motion.div key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                    className="glass-card rounded-2xl p-4 flex items-start gap-4"
                    style={{ border: `1px solid ${color}20` }}
                    data-testid={`notification-${n.id}`}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${color}15` }}>
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-sm">{n.title}</p>
                      <p className="text-white/50 text-xs mt-0.5 leading-relaxed">{n.message}</p>
                      <p className="text-white/25 text-[10px] mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                    </div>
                    <button onClick={() => markReadMutation.mutate({ id: n.id })} data-testid={`button-read-${n.id}`}
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-[#00D4AA] transition-colors"
                      style={{ background: "rgba(255,255,255,0.05)" }}>
                      <Check size={12} />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Read */}
        {read.length > 0 && (
          <div>
            <p className="text-white/40 text-xs uppercase tracking-wider mb-3">Earlier</p>
            <div className="space-y-2">
              {read.map((n, i) => {
                const Icon = TYPE_ICONS[n.type] || Bell;
                const color = TYPE_COLORS[n.type] || "#00D4AA";
                return (
                  <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                    className="glass-card rounded-2xl p-4 flex items-start gap-4 opacity-60"
                    data-testid={`notification-read-${n.id}`}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: "rgba(255,255,255,0.05)" }}>
                      <Icon size={18} style={{ color: "rgba(255,255,255,0.3)" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white/60 font-medium text-sm">{n.title}</p>
                      <p className="text-white/30 text-xs mt-0.5 leading-relaxed">{n.message}</p>
                      <p className="text-white/20 text-[10px] mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {(!notifications || notifications.length === 0) && (
          <div className="glass-card rounded-2xl p-16 text-center">
            <Bell size={40} className="mx-auto mb-4 text-white/20" />
            <p className="text-white/30">No notifications yet</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
