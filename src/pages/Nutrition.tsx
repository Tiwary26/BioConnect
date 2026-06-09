import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetNutritionPlan, useCreateNutritionPlan, useGetMealLogs, useCreateMealLog, getGetNutritionPlanQueryKey, getGetMealLogsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadialBarChart, RadialBar, ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { Salad, Plus, Coffee, UtensilsCrossed, Apple, Moon } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const MEAL_ICONS: Record<string, any> = { breakfast: Coffee, lunch: UtensilsCrossed, dinner: Moon, snack: Apple };
const MACRO_COLORS = ["#00D4AA", "#00B8D9", "#7C3AED", "#F59E0B"];

export default function Nutrition() {
  const queryClient = useQueryClient();
  const { data: plan, isLoading: planLoading } = useGetNutritionPlan();
  const { data: mealLogs } = useGetMealLogs();
  const [goal, setGoal] = useState("maintenance");
  const [logDialogOpen, setLogDialogOpen] = useState(false);
  const [logData, setLogData] = useState({ mealType: "breakfast", foods: "", calories: "" });

  const createPlanMutation = useCreateNutritionPlan({
    mutation: {
      onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetNutritionPlanQueryKey() }),
    },
  });

  const logMealMutation = useCreateMealLog({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetMealLogsQueryKey() });
        setLogDialogOpen(false);
      },
    },
  });

  const todayLogs = mealLogs?.filter(l => {
    const d = new Date(l.loggedAt);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }) ?? [];

  const todayCalories = todayLogs.reduce((s, l) => s + l.calories, 0);

  const macroData = plan ? [
    { name: "Protein", value: plan.macros.protein, fill: MACRO_COLORS[0] },
    { name: "Carbs", value: plan.macros.carbs, fill: MACRO_COLORS[1] },
    { name: "Fat", value: plan.macros.fat, fill: MACRO_COLORS[2] },
    { name: "Fiber", value: plan.macros.fiber, fill: MACRO_COLORS[3] },
  ] : [];

  return (
    <Layout>
      <div className="p-6 max-w-6xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">Nutrition Planner</h1>
            <p className="text-white/40 text-sm">AI-personalized meal plans based on your health goals</p>
          </div>
          <div className="flex gap-3">
            <Dialog open={logDialogOpen} onOpenChange={setLogDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-white/10 text-white/70 hover:text-white" data-testid="button-log-meal">
                  <Plus size={16} className="mr-2" /> Log Meal
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-[#0A0F1C] border-white/10 text-white">
                <DialogHeader><DialogTitle>Log a Meal</DialogTitle></DialogHeader>
                <div className="space-y-4 pt-2">
                  <Select value={logData.mealType} onValueChange={v => setLogData({ ...logData, mealType: v })}>
                    <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-meal-type"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="breakfast">Breakfast</SelectItem>
                      <SelectItem value="lunch">Lunch</SelectItem>
                      <SelectItem value="dinner">Dinner</SelectItem>
                      <SelectItem value="snack">Snack</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Foods (comma-separated)" value={logData.foods} onChange={e => setLogData({ ...logData, foods: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30" data-testid="input-foods" />
                  <Input type="number" placeholder="Calories" value={logData.calories} onChange={e => setLogData({ ...logData, calories: e.target.value })}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30" data-testid="input-calories" />
                  <Button className="w-full" style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)", color: "#0A0F1C" }}
                    data-testid="button-save-meal-log"
                    onClick={() => logMealMutation.mutate({ data: { mealType: logData.mealType, foods: logData.foods.split(",").map(s => s.trim()), calories: parseInt(logData.calories) || 0 } })}
                    disabled={logMealMutation.isPending}>Save</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {/* Generate plan or show existing */}
        {!plan && !planLoading && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-8 text-center" style={{ border: "1px solid rgba(0,212,170,0.15)" }}>
            <Salad size={40} className="mx-auto mb-4" style={{ color: "#00D4AA" }} />
            <h2 className="text-white font-black text-xl mb-2">Generate Your Nutrition Plan</h2>
            <p className="text-white/50 text-sm mb-6">Select your goal and AI will create a personalized meal plan</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Select value={goal} onValueChange={setGoal}>
                <SelectTrigger className="w-48 bg-white/5 border-white/10 text-white" data-testid="select-nutrition-goal"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="weight_loss">Weight Loss</SelectItem>
                  <SelectItem value="muscle_gain">Muscle Gain</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="heart_health">Heart Health</SelectItem>
                  <SelectItem value="diabetes_management">Diabetes Management</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={() => createPlanMutation.mutate({ data: { goal: goal as any } })}
                data-testid="button-generate-plan"
                disabled={createPlanMutation.isPending}
                className="font-bold text-[#0A0F1C]"
                style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
                {createPlanMutation.isPending ? "Generating..." : "Generate Plan"}
              </Button>
            </div>
          </motion.div>
        )}

        {plan && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calorie tracker */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card rounded-2xl p-6" data-testid="card-calories">
              <h2 className="text-white font-bold mb-4">Daily Calories</h2>
              <div className="flex flex-col items-center">
                <div className="relative">
                  <ResponsiveContainer width={160} height={160}>
                    <PieChart>
                      <Pie data={[{ value: todayCalories }, { value: Math.max(0, plan.dailyCalories - todayCalories) }]} cx="50%" cy="50%" innerRadius={55} outerRadius={75} startAngle={90} endAngle={-270} dataKey="value">
                        <Cell fill="#00D4AA" />
                        <Cell fill="rgba(255,255,255,0.05)" />
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-2xl font-black text-white">{todayCalories}</p>
                    <p className="text-white/40 text-xs">/ {plan.dailyCalories}</p>
                  </div>
                </div>
                <p className="text-white/50 text-sm mt-2">{Math.max(0, plan.dailyCalories - todayCalories)} remaining</p>
              </div>
              {/* Macros */}
              <div className="mt-4 space-y-2">
                {macroData.map(m => (
                  <div key={m.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: m.fill }} />
                      <span className="text-white/60 text-xs">{m.name}</span>
                    </div>
                    <span className="text-white text-xs font-bold">{m.value}g</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Meal plan */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-white font-bold">Today's Meal Plan</h2>
                <span className="text-white/40 text-sm">Goal: {(plan.goal ?? "").replace(/_/g, " ")}</span>
              </div>
              {plan.meals.map((meal: any, i: number) => {
                const Icon = MEAL_ICONS[meal.type] || UtensilsCrossed;
                return (
                  <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                    className="glass-card rounded-2xl p-4" data-testid={`card-meal-${meal.type}`}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,212,170,0.1)" }}>
                          <Icon size={18} style={{ color: "#00D4AA" }} />
                        </div>
                        <div>
                          <p className="text-white font-bold capitalize">{meal.type}</p>
                          <p className="text-white/50 text-xs">{meal.name}</p>
                        </div>
                      </div>
                      <span className="text-[#00D4AA] font-bold">{meal.calories} kcal</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {meal.foods.map((f: string, j: number) => (
                        <span key={j} className="px-2 py-0.5 rounded-md text-xs" style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.6)" }}>{f}</span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Today's meal logs */}
        {todayLogs.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4">Today's Meal Log</h2>
            <div className="space-y-2">
              {todayLogs.map(l => (
                <div key={l.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}
                  data-testid={`meal-log-${l.id}`}>
                  <div>
                    <p className="text-white text-sm font-medium capitalize">{l.mealType}</p>
                    <p className="text-white/40 text-xs">{l.foods.slice(0, 3).join(", ")}</p>
                  </div>
                  <span className="text-[#00D4AA] font-bold text-sm">{l.calories} kcal</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
