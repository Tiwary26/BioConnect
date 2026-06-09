import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { usePredictDiseaseRisk, useGetRiskHistory } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Shield, Heart, Activity, Scale, TrendingDown, TrendingUp, Minus, ChevronRight } from "lucide-react";

const DISEASES = [
  { id: "diabetes", label: "Diabetes", icon: Activity, color: "#00D4AA", description: "Analyze your risk based on glucose, BMI, and lifestyle" },
  { id: "heart_disease", label: "Heart Disease", icon: Heart, color: "#EF4444", description: "Cardiovascular risk from BP, heart rate, and activity" },
  { id: "obesity", label: "Obesity", icon: Scale, color: "#F59E0B", description: "Weight and lifestyle-based obesity risk assessment" },
  { id: "hypertension", label: "Hypertension", icon: Shield, color: "#7C3AED", description: "Blood pressure and stress-based hypertension risk" },
];

const riskColors = { low: "#00D4AA", moderate: "#F59E0B", high: "#EF4444", very_high: "#DC2626" };
const riskBg = { low: "rgba(0,212,170,0.1)", moderate: "rgba(245,158,11,0.1)", high: "rgba(239,68,68,0.1)", very_high: "rgba(220,38,38,0.1)" };

function RiskMeter({ score, color }: { score: number; color: string }) {
  return (
    <div className="relative w-full">
      <div className="flex justify-between text-xs text-white/30 mb-1">
        <span>0</span><span>Low</span><span>Moderate</span><span>High</span><span>100</span>
      </div>
      <div className="h-4 rounded-full overflow-hidden relative" style={{ background: "rgba(255,255,255,0.05)" }}>
        <motion.div className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, #00D4AA, ${color})` }}
          initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 1.5, ease: "easeOut" }} />
        <div className="absolute inset-0 flex items-center justify-end pr-2">
          <span className="text-white text-xs font-bold">{score.toFixed(0)}%</span>
        </div>
      </div>
    </div>
  );
}

export default function RiskPrediction() {
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);
  const { data: history } = useGetRiskHistory();

  const predictMutation = usePredictDiseaseRisk({
    mutation: { onSuccess: (data) => setResult(data) },
  });

  const handlePredict = (diseaseType: string) => {
    setSelected(diseaseType);
    setResult(null);
    predictMutation.mutate({ data: { diseaseType: diseaseType as any } });
  };

  return (
    <Layout>
      <div className="p-6 max-w-5xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">Disease Risk Prediction</h1>
          <p className="text-white/40 text-sm">AI-powered analysis of your disease risk based on health data</p>
        </motion.div>

        {/* Disease selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DISEASES.map(({ id, label, icon: Icon, color, description }, i) => (
            <motion.div key={id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }} onClick={() => handlePredict(id)}
              data-testid={`card-disease-${id}`}
              className={`glass-card rounded-2xl p-5 cursor-pointer transition-all ${selected === id ? "ring-1" : ""}`}
              style={selected === id ? { outline: `1px solid ${color}`, border: `1px solid ${color}40` } : {}}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                <Icon size={22} style={{ color }} />
              </div>
              <p className="text-white font-bold mb-1">{label}</p>
              <p className="text-white/40 text-xs leading-relaxed">{description}</p>
              <div className="mt-3 flex items-center gap-1 text-xs" style={{ color }}>
                Analyze <ChevronRight size={12} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Result */}
        {(predictMutation.isPending || result) && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-6" style={{ border: result ? `1px solid ${riskColors[result.riskLevel as keyof typeof riskColors]}20` : "1px solid rgba(255,255,255,0.05)" }}>
            {predictMutation.isPending ? (
              <div className="flex items-center justify-center py-12 gap-4">
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}>
                  <Shield size={28} style={{ color: "#00D4AA" }} />
                </motion.div>
                <p className="text-white/60">Analyzing your health data with AI...</p>
              </div>
            ) : result && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-white font-black text-xl">{result.diseaseType.replace(/_/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase())} Risk</h2>
                    <div className="inline-flex items-center gap-2 mt-1 px-3 py-1 rounded-lg text-sm font-bold"
                      style={{ background: riskBg[result.riskLevel as keyof typeof riskBg], color: riskColors[result.riskLevel as keyof typeof riskColors] }}>
                      {result.riskLevel.replace(/_/g, " ").toUpperCase()}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-5xl font-black" style={{ color: riskColors[result.riskLevel as keyof typeof riskColors] }}>{result.riskScore.toFixed(0)}<span className="text-2xl">%</span></p>
                    <p className="text-white/40 text-xs">Risk Score</p>
                  </div>
                </div>

                <RiskMeter score={result.riskScore} color={riskColors[result.riskLevel as keyof typeof riskColors]} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Factors */}
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-3">Risk Factors</p>
                    <div className="space-y-2">
                      {result.factors.map((f: any, i: number) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}>
                          {f.impact === "positive" ? <TrendingUp size={14} className="mt-0.5 text-[#00D4AA] shrink-0" /> :
                           f.impact === "negative" ? <TrendingDown size={14} className="mt-0.5 text-[#EF4444] shrink-0" /> :
                           <Minus size={14} className="mt-0.5 text-[#F59E0B] shrink-0" />}
                          <div>
                            <p className="text-white text-sm font-medium">{f.name}</p>
                            <p className="text-white/40 text-xs">{f.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-3">AI Recommendations</p>
                    <div className="space-y-2">
                      {result.recommendations.map((r: string, i: number) => (
                        <div key={i} className="flex items-start gap-2 p-3 rounded-xl" style={{ background: "rgba(0,212,170,0.05)" }}>
                          <ChevronRight size={14} className="mt-0.5 shrink-0" style={{ color: "#00D4AA" }} />
                          <p className="text-white/70 text-sm">{r}</p>
                        </div>
                      ))}
                    </div>
                    {result.aiInsights && (
                      <div className="mt-3 p-3 rounded-xl text-sm text-white/60 leading-relaxed"
                        style={{ background: "rgba(124,58,237,0.05)", border: "1px solid rgba(124,58,237,0.15)" }}>
                        {result.aiInsights}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* History */}
        {history && history.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-6">
            <h2 className="text-white font-bold mb-4">Previous Predictions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {history.slice(0, 6).map(p => (
                <div key={p.id} className="p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.03)", border: `1px solid ${riskColors[p.riskLevel as keyof typeof riskColors]}15` }}
                  data-testid={`history-prediction-${p.id}`}>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-white font-medium text-sm">{p.diseaseType.replace(/_/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase())}</p>
                    <span className="text-xs font-bold" style={{ color: riskColors[p.riskLevel as keyof typeof riskColors] }}>{p.riskScore.toFixed(0)}%</span>
                  </div>
                  <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                    <div className="h-full rounded-full" style={{ width: `${p.riskScore}%`, background: riskColors[p.riskLevel as keyof typeof riskColors] }} />
                  </div>
                  <p className="text-white/30 text-[10px] mt-2">{new Date(p.predictedAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
