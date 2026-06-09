import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetFitnessGoals, useGetWorkouts, useGetFitnessSummary, useCreateFitnessGoal, useLogWorkout, getGetFitnessGoalsQueryKey, getGetWorkoutsQueryKey, getGetFitnessSummaryQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Dumbbell, Flame, Clock, Target, Trophy, Plus, Activity, TrendingUp } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const WORKOUT_TYPES = ["running", "cycling", "swimming", "yoga", "strength", "walking", "hiit", "other"];
const TYPE_COLORS: Record<string, string> = {
  running: "#00D4AA", cycling: "#00B8D9", swimming: "#7C3AED", yoga: "#F59E0B",
  strength: "#EF4444", walking: "#10B981", hiit: "#EC4899", other: "#6366F1",
};

function ProgressRing({ value, max, color, label }: any) {
  const pct = Math.min(value / max, 1);
  const r = 40, c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 96 96">
          <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
          <motion.circle cx="48" cy="48" r={r} fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
            strokeDasharray={c} initial={{ strokeDashoffset: c }} animate={{ strokeDashoffset: c - pct * c }} transition={{ duration: 1.2, ease: "easeOut" }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-lg font-black text-white">{value}</p>
          <p className="text-[9px] text-white/30">/ {max}</p>
        </div>
      </div>
      <p className="text-white/50 text-xs mt-1">{label}</p>
    </div>
  );
}

export default function Fitness() {
  const queryClient = useQueryClient();
  const { data: goals } = useGetFitnessGoals();
  const { data: workouts } = useGetWorkouts();
  const { data: summary } = useGetFitnessSummary();
  const [goalDialog, setGoalDialog] = useState(false);
  const [workoutDialog, setWorkoutDialog] = useState(false);
  const [goalForm, setGoalForm] = useState({ type: "steps", target: "", unit: "steps", deadline: "" });
  const [workoutForm, setWorkoutForm] = useState({ type: "running", duration: "", caloriesBurned: "" });

  const createGoalMutation = useCreateFitnessGoal({
    mutation: { onSuccess: () => { queryClient.invalidateQueries({ queryKey: getGetFitnessGoalsQueryKey() }); setGoalDialog(false); } },
  });
  const logWorkoutMutation = useLogWorkout({
    mutation: { onSuccess: () => { queryClient.invalidateQueries({ queryKey: getGetWorkoutsQueryKey() }); queryClient.invalidateQueries({ queryKey: getGetFitnessSummaryQueryKey() }); setWorkoutDialog(false); } },
  });

  const workoutChartData = workouts?.slice(0, 7).reverse().map((w, i) => ({
    name: WORKOUT_TYPES.includes(w.type) ? w.type.slice(0, 4) : "oth",
    calories: w.caloriesBurned,
    minutes: w.duration,
  })) ?? [];

  return (
    <Layout>
      <div className="p-6 max-w-6xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">Fitness Tracker</h1>
            <p className="text-white/40 text-sm">Track workouts, set goals, and monitor your progress</p>
          </div>
          <div className="flex gap-3">
            <Dialog open={workoutDialog} onOpenChange={setWorkoutDialog}>
              <DialogTrigger asChild>
                <Button className="text-[#0A0F1C] font-bold" style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }} data-testid="button-log-workout">
                  <Plus size={16} className="mr-2" /> Log Workout
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#0A0F1C] border-white/10 text-white">
                <DialogHeader><DialogTitle>Log Workout</DialogTitle></DialogHeader>
                <div className="space-y-4 pt-2">
                  <Select value={workoutForm.type} onValueChange={v => setWorkoutForm({ ...workoutForm, type: v })}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-workout-type"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {WORKOUT_TYPES.map(t => <SelectItem key={t} value={t} className="capitalize">{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <Input type="number" placeholder="Duration (minutes)" value={workoutForm.duration} onChange={e => setWorkoutForm({ ...workoutForm, duration: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30" data-testid="input-duration" />
                  <Input type="number" placeholder="Calories burned" value={workoutForm.caloriesBurned} onChange={e => setWorkoutForm({ ...workoutForm, caloriesBurned: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30" data-testid="input-calories" />
                  <Button className="w-full font-bold text-[#0A0F1C]" data-testid="button-save-workout"
                    style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}
                    onClick={() => logWorkoutMutation.mutate({ data: { type: workoutForm.type as any, duration: parseInt(workoutForm.duration), caloriesBurned: parseInt(workoutForm.caloriesBurned) } })}
                    disabled={logWorkoutMutation.isPending}>Save Workout</Button>
                </div>
              </DialogContent>
            </Dialog>
            <Dialog open={goalDialog} onOpenChange={setGoalDialog}>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-white/10 text-white/70 hover:text-white" data-testid="button-set-goal">
                  <Target size={16} className="mr-2" /> Set Goal
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#0A0F1C] border-white/10 text-white">
                <DialogHeader><DialogTitle>Set Fitness Goal</DialogTitle></DialogHeader>
                <div className="space-y-4 pt-2">
                  <Select value={goalForm.type} onValueChange={v => setGoalForm({ ...goalForm, type: v })}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="steps">Daily Steps</SelectItem>
                      <SelectItem value="weight">Weight (kg)</SelectItem>
                      <SelectItem value="calories">Calories/day</SelectItem>
                      <SelectItem value="workout_frequency">Weekly Workouts</SelectItem>
                      <SelectItem value="sleep">Sleep Hours</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input type="number" placeholder="Target" value={goalForm.target} onChange={e => setGoalForm({ ...goalForm, target: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30" data-testid="input-target" />
                  <Input type="date" placeholder="Deadline" value={goalForm.deadline} onChange={e => setGoalForm({ ...goalForm, deadline: e.target.value })}
                    className="bg-white/5 border-white/10 text-white" data-testid="input-deadline" />
                  <Button className="w-full font-bold text-[#0A0F1C]" data-testid="button-save-goal"
                    style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}
                    onClick={() => createGoalMutation.mutate({ data: { type: goalForm.type as any, target: parseFloat(goalForm.target), unit: goalForm.unit, deadline: goalForm.deadline } })}
                    disabled={createGoalMutation.isPending}>Save Goal</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {/* Summary rings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold">Weekly Summary</h2>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: "rgba(0,212,170,0.1)" }}>
              <Trophy size={14} style={{ color: "#00D4AA" }} />
              <span className="text-[#00D4AA] text-sm font-semibold">{summary?.currentStreak ?? 0} day streak</span>
            </div>
          </div>
          <div className="flex items-center justify-around">
            {summary?.progressRings?.map((ring: any) => (
              <ProgressRing key={ring.label} value={ring.value} max={ring.max} color={ring.color} label={ring.label} />
            ))}
            {!summary && [
              { value: 0, max: 5, color: "#00D4AA", label: "Workouts" },
              { value: 0, max: 150, color: "#00B8D9", label: "Minutes" },
              { value: 0, max: 2000, color: "#7C3AED", label: "Calories" },
            ].map(r => <ProgressRing key={r.label} {...r} />)}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Goals */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4">Active Goals</h2>
            {!goals || goals.length === 0 ? (
              <div className="text-center py-8">
                <Target size={32} className="mx-auto mb-3 text-white/20" />
                <p className="text-white/30 text-sm">No goals set yet. Click "Set Goal" to add one.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {goals.filter(g => g.status === "active").map(g => {
                  const pct = Math.min((g.current / g.target) * 100, 100);
                  return (
                    <div key={g.id} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }} data-testid={`goal-${g.id}`}>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-white font-medium text-sm capitalize">{g.type.replace(/_/g, " ")}</p>
                        <p className="text-white/50 text-xs">{g.current}/{g.target} {g.unit}</p>
                      </div>
                      <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                        <motion.div className="h-full rounded-full" style={{ background: "linear-gradient(90deg, #00D4AA, #00B8D9)" }}
                          initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 1 }} />
                      </div>
                      <p className="text-white/30 text-[10px] mt-1">Deadline: {g.deadline}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* Recent workouts */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4">Recent Workouts</h2>
            {!workouts || workouts.length === 0 ? (
              <div className="text-center py-8">
                <Dumbbell size={32} className="mx-auto mb-3 text-white/20" />
                <p className="text-white/30 text-sm">No workouts yet. Log your first workout!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {workouts.slice(0, 5).map(w => (
                  <div key={w.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }} data-testid={`workout-${w.id}`}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: `${TYPE_COLORS[w.type] || "#6366F1"}20` }}>
                      <Activity size={16} style={{ color: TYPE_COLORS[w.type] || "#6366F1" }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm capitalize">{w.type}</p>
                      <div className="flex gap-3 text-white/40 text-xs">
                        <span className="flex items-center gap-1"><Clock size={10} />{w.duration} min</span>
                        <span className="flex items-center gap-1"><Flame size={10} />{w.caloriesBurned} kcal</span>
                      </div>
                    </div>
                    <span className="text-white/25 text-xs">{new Date(w.loggedAt).toLocaleDateString()}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* Chart */}
        {workoutChartData.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4">Workout History</h2>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={workoutChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
                <Tooltip contentStyle={{ background: "rgba(10,15,28,0.9)", border: "1px solid rgba(0,212,170,0.2)", borderRadius: 12, color: "white" }} />
                <Bar dataKey="calories" fill="#00D4AA" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
