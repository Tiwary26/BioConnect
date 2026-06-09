import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetAchievements, useGetMe } from "@workspace/api-client-react";
import { Award, Lock, Trophy, Zap, Star } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Achievements() {
  const { data: achievements, isLoading } = useGetAchievements();
  const { data: me } = useGetMe();

  const earned = achievements?.filter(a => a.earned) ?? [];
  const unearned = achievements?.filter(a => !a.earned) ?? [];

  return (
    <Layout>
      <div className="p-6 max-w-5xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">Achievements & Badges</h1>
          <p className="text-white/40 text-sm">Track your health milestones and earn rewards</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { icon: Trophy, label: "Earned", value: earned.length, color: "#F59E0B" },
            { icon: Star, label: "Total", value: achievements?.length ?? 0, color: "#00D4AA" },
            { icon: Zap, label: "Streak", value: me?.streak ?? 0, color: "#7C3AED" },
          ].map(({ icon: Icon, label, value, color }, i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl p-5 text-center">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: `${color}15` }}>
                <Icon size={20} style={{ color }} />
              </div>
              <p className="text-2xl font-black text-white">{value}</p>
              <p className="text-white/40 text-xs">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Earned */}
        {earned.length > 0 && (
          <div>
            <h2 className="text-white/60 text-xs uppercase tracking-wider mb-3">Earned ({earned.length})</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {earned.map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="glass-card rounded-2xl p-5 text-center" style={{ border: "1px solid rgba(245,158,11,0.2)" }}
                  data-testid={`achievement-${a.id}`}>
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3 text-2xl"
                    style={{ background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)" }}>
                    {a.icon}
                  </div>
                  <p className="text-white font-bold text-sm">{a.name}</p>
                  <p className="text-white/40 text-xs mt-1">{a.description}</p>
                  {a.earnedAt && <p className="text-[#F59E0B] text-[10px] mt-2">{new Date(a.earnedAt).toLocaleDateString()}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Locked */}
        {unearned.length > 0 && (
          <div>
            <h2 className="text-white/60 text-xs uppercase tracking-wider mb-3">In Progress ({unearned.length})</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {isLoading ? Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-2xl" />) :
               unearned.map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  className="glass-card rounded-2xl p-5 text-center opacity-60" data-testid={`achievement-locked-${a.id}`}>
                  <div className="relative w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-3 text-2xl"
                    style={{ background: "rgba(255,255,255,0.05)", filter: "grayscale(1)" }}>
                    {a.icon}
                    <div className="absolute inset-0 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,0,0,0.4)" }}>
                      <Lock size={16} className="text-white/40" />
                    </div>
                  </div>
                  <p className="text-white/60 font-bold text-sm">{a.name}</p>
                  <p className="text-white/30 text-xs mt-1">{a.description}</p>
                  {a.progress !== null && a.target !== null && (
                    <div className="mt-3">
                      <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                        <div className="h-full rounded-full" style={{ width: `${Math.min(((a.progress ?? 0) / (a.target ?? 1)) * 100, 100)}%`, background: "#00D4AA" }} />
                      </div>
                      <p className="text-white/20 text-[10px] mt-1">{a.progress}/{a.target}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {!isLoading && (!achievements || achievements.length === 0) && (
          <div className="glass-card rounded-2xl p-16 text-center">
            <Award size={48} className="mx-auto mb-4 text-white/20" />
            <p className="text-white/30">No achievements yet. Start tracking your health to earn badges!</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
