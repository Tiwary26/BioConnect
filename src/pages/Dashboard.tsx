import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetDashboardSummary, useGetWeeklyAnalytics, useGetActivityFeed, useGetLatestHealthMetrics, useGetMe } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Heart, Droplets, Moon, Footprints, Flame, Calendar, AlertTriangle, Zap, Trophy, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { useState } from "react";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
};

function MetricCard({ icon: Icon, label, value, unit, color, index }: any) {
  return (
    <motion.div custom={index} variants={cardVariants} initial="hidden" animate="visible"
      whileHover={{ y: -3, scale: 1.02 }}
      className="glass-card rounded-2xl p-5 relative overflow-hidden"
      data-testid={`card-metric-${label.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full opacity-10 blur-xl"
        style={{ background: color }} />
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}20`, border: `1px solid ${color}30` }}>
          <Icon size={18} style={{ color }} />
        </div>
        <span className="text-white/30 text-xs">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-black text-white">{value ?? "—"}</span>
        {unit && <span className="text-white/50 text-sm">{unit}</span>}
      </div>
    </motion.div>
  );
}

function HealthScoreRing({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const color = score >= 80 ? "#00D4AA" : score >= 60 ? "#00B8D9" : "#F59E0B";

  return (
    <div className="flex items-center justify-center">
      <div className="relative w-36 h-36">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
          <motion.circle
            cx="70" cy="70" r={radius} fill="none"
            stroke={color} strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-4xl font-black text-white">{score}</motion.span>
          <span className="text-xs text-white/40">Health Score</span>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data: summary, isLoading: summaryLoading } = useGetDashboardSummary();
  const { data: analytics, isLoading: analyticsLoading } = useGetWeeklyAnalytics();
  const { data: feed } = useGetActivityFeed();
  const { data: latest } = useGetLatestHealthMetrics();
  const { data: me } = useGetMe();
  const [chartKey, setChartKey] = useState<"healthScore" | "steps" | "calories" | "sleep">("healthScore");

  const chartLabels = { healthScore: "Health Score", steps: "Steps", calories: "Calories", sleep: "Sleep (hrs)" };

  return (
    <Layout>
      <div className="p-6 space-y-6 max-w-7xl">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">
              Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"},{" "}
              <span style={{ color: "#00D4AA" }}>{me?.name?.split(" ")[0] ?? "there"}</span>
            </h1>
            <p className="text-white/40 text-sm">Here's your health overview for today</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.2)" }}>
            <Trophy size={16} style={{ color: "#00D4AA" }} />
            <span className="text-[#00D4AA] text-sm font-semibold">{summary?.streak ?? 0} day streak</span>
          </div>
        </motion.div>

        {/* Top row: Health score + quick metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Health score card */}
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
            className="glass-card rounded-2xl p-6 lg:col-span-1 flex flex-col items-center justify-center"
            style={{ border: "1px solid rgba(0,212,170,0.15)" }}
            data-testid="card-health-score">
            {summaryLoading ? <Skeleton className="w-36 h-36 rounded-full" /> : (
              <>
                <HealthScoreRing score={summary?.healthScore ?? 75} />
                <div className="mt-4 grid grid-cols-2 gap-3 w-full">
                  <div className="text-center p-2 rounded-xl" style={{ background: "rgba(0,212,170,0.05)" }}>
                    <p className="text-[#00D4AA] font-bold text-sm">{summary?.appointmentsThisWeek ?? 0}</p>
                    <p className="text-white/40 text-[10px]">Appts</p>
                  </div>
                  <div className="text-center p-2 rounded-xl" style={{ background: "rgba(124,58,237,0.05)" }}>
                    <p className="text-[#7C3AED] font-bold text-sm">{summary?.badges ?? 0}</p>
                    <p className="text-white/40 text-[10px]">Badges</p>
                  </div>
                </div>
              </>
            )}
          </motion.div>

          {/* Quick metrics */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-4">
            {summaryLoading ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />) : (
              <>
                <MetricCard icon={Heart} label="BMI" value={summary?.bmi?.toFixed(1)} color="#00D4AA" index={0} />
                <MetricCard icon={Droplets} label="Water Intake" value={summary?.waterIntake?.toFixed(1)} unit="L" color="#00B8D9" index={1} />
                <MetricCard icon={Moon} label="Sleep" value={summary?.sleepHours?.toFixed(1)} unit="hrs" color="#7C3AED" index={2} />
                <MetricCard icon={Footprints} label="Steps Today" value={summary?.stepsToday?.toLocaleString()} color="#00D4AA" index={3} />
                <MetricCard icon={Flame} label="Active Cal" value={summary?.activeCalories} unit="kcal" color="#F59E0B" index={4} />
                <MetricCard icon={AlertTriangle} label="Risk Alerts" value={summary?.riskAlerts ?? 0} color="#EF4444" index={5} />
              </>
            )}
          </div>
        </div>

        {/* Weekly Analytics Chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6" data-testid="card-weekly-analytics">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-white font-bold text-lg">Weekly Analytics</h2>
              <p className="text-white/40 text-xs">7-day health overview</p>
            </div>
            <div className="flex gap-2">
              {(Object.keys(chartLabels) as Array<keyof typeof chartLabels>).map(key => (
                <button key={key} onClick={() => setChartKey(key)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${chartKey === key ? "text-[#0A0F1C]" : "text-white/50 hover:text-white"}`}
                  style={chartKey === key ? { background: "linear-gradient(135deg, #00D4AA, #00B8D9)" } : {}}>
                  {chartLabels[key].split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
          {analyticsLoading ? <Skeleton className="h-48 w-full rounded-xl" /> : (
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={analytics?.days}>
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D4AA" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#00D4AA" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "rgba(10,15,28,0.9)", border: "1px solid rgba(0,212,170,0.2)", borderRadius: 12, color: "white" }} />
                <Area type="monotone" dataKey={chartKey} stroke="#00D4AA" strokeWidth={2} fill="url(#chartGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </motion.div>

        {/* Latest Metrics + Activity Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Latest vitals */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
            className="glass-card rounded-2xl p-6" data-testid="card-latest-vitals">
            <h2 className="text-white font-bold text-lg mb-4">Latest Vitals</h2>
            <div className="space-y-3">
              {[
                { label: "Blood Pressure", value: latest?.bloodPressure ? `${latest.bloodPressure.systolic}/${latest.bloodPressure.diastolic}` : "—", unit: "mmHg", color: "#EF4444" },
                { label: "Heart Rate", value: latest?.heartRate?.value ?? "—", unit: "bpm", color: "#F59E0B" },
                { label: "Blood Glucose", value: latest?.bloodGlucose?.value ?? "—", unit: latest?.bloodGlucose?.unit ?? "mg/dL", color: "#7C3AED" },
                { label: "Weight", value: latest?.weight?.value ?? "—", unit: "kg", color: "#00D4AA" },
              ].map(v => (
                <div key={v.label} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.02)" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ background: v.color }} />
                    <span className="text-white/60 text-sm">{v.label}</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-white font-bold">{v.value}</span>
                    <span className="text-white/40 text-xs">{v.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Activity feed */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }}
            className="glass-card rounded-2xl p-6" data-testid="card-activity-feed">
            <h2 className="text-white font-bold text-lg mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {!feed || feed.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-4">No recent activity. Start tracking your health!</p>
              ) : feed.slice(0, 5).map((item, i) => (
                <motion.div key={item.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.02)" }}
                  data-testid={`activity-item-${item.id}`}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ background: item.type === "metric" ? "rgba(0,212,170,0.15)" : item.type === "workout" ? "rgba(124,58,237,0.15)" : "rgba(0,184,217,0.15)" }}>
                    <Zap size={14} style={{ color: item.type === "metric" ? "#00D4AA" : item.type === "workout" ? "#7C3AED" : "#00B8D9" }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{item.title}</p>
                    <p className="text-white/40 text-xs">{item.description}</p>
                  </div>
                  <span className="text-white/25 text-xs shrink-0">{new Date(item.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
