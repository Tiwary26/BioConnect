import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useAnalyzeSymptoms, useGetSymptomHistory } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Brain, Send, Plus, X, AlertTriangle, CheckCircle, Clock, ChevronRight } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const COMMON_SYMPTOMS = ["Headache", "Fever", "Fatigue", "Cough", "Nausea", "Dizziness", "Chest pain", "Shortness of breath", "Back pain", "Joint pain"];

const riskColors = { low: "#00D4AA", medium: "#F59E0B", high: "#EF4444", critical: "#DC2626" };
const riskBg = { low: "rgba(0,212,170,0.1)", medium: "rgba(245,158,11,0.1)", high: "rgba(239,68,68,0.1)", critical: "rgba(220,38,38,0.1)" };

export default function Symptoms() {
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [severity, setSeverity] = useState<"mild" | "moderate" | "severe">("mild");
  const [result, setResult] = useState<any>(null);

  const { data: history } = useGetSymptomHistory();
  const analyzeMutation = useAnalyzeSymptoms({
    mutation: {
      onSuccess: (data) => setResult(data),
    },
  });

  const addSymptom = (s: string) => {
    const trimmed = s.trim();
    if (trimmed && !symptoms.includes(trimmed)) {
      setSymptoms([...symptoms, trimmed]);
      setInput("");
    }
  };

  const removeSymptom = (s: string) => setSymptoms(symptoms.filter(x => x !== s));

  const handleAnalyze = () => {
    if (symptoms.length === 0) return;
    setResult(null);
    analyzeMutation.mutate({ data: { symptoms, severity } });
  };

  return (
    <Layout>
      <div className="p-6 max-w-5xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">AI Symptom Checker</h1>
          <p className="text-white/40 text-sm">Describe your symptoms and our AI will analyze possible conditions</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input panel */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
            className="lg:col-span-2 glass-card rounded-2xl p-6 space-y-5" style={{ border: "1px solid rgba(0,212,170,0.1)" }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,212,170,0.15)" }}>
                <Brain size={20} style={{ color: "#00D4AA" }} />
              </div>
              <div>
                <p className="text-white font-bold">Symptom Input</p>
                <p className="text-white/40 text-xs">Add all symptoms you are experiencing</p>
              </div>
            </div>

            {/* Symptom chips */}
            <div className="flex flex-wrap gap-2 min-h-12">
              <AnimatePresence>
                {symptoms.map(s => (
                  <motion.div key={s} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium"
                    style={{ background: "rgba(0,212,170,0.15)", border: "1px solid rgba(0,212,170,0.3)", color: "#00D4AA" }}>
                    {s}
                    <button onClick={() => removeSymptom(s)} className="ml-1 hover:text-white">
                      <X size={12} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
              {symptoms.length === 0 && <p className="text-white/20 text-sm self-center">Add symptoms below...</p>}
            </div>

            {/* Input */}
            <div className="flex gap-2">
              <Input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && addSymptom(input)}
                placeholder="Type a symptom..." data-testid="input-symptom"
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00D4AA]" />
              <Button onClick={() => addSymptom(input)} size="icon" data-testid="button-add-symptom"
                style={{ background: "rgba(0,212,170,0.15)", border: "1px solid rgba(0,212,170,0.3)" }}>
                <Plus size={16} style={{ color: "#00D4AA" }} />
              </Button>
            </div>

            {/* Common symptoms */}
            <div>
              <p className="text-white/40 text-xs mb-2 uppercase tracking-wider">Quick add</p>
              <div className="flex flex-wrap gap-2">
                {COMMON_SYMPTOMS.map(s => (
                  <button key={s} onClick={() => addSymptom(s)} data-testid={`button-symptom-${s.toLowerCase().replace(/\s+/g, "-")}`}
                    className={`px-3 py-1 rounded-lg text-xs transition-all ${symptoms.includes(s) ? "opacity-40 cursor-not-allowed" : "hover:text-white"}`}
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.6)" }}
                    disabled={symptoms.includes(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Severity */}
            <div className="flex items-center gap-3">
              <span className="text-white/60 text-sm">Severity:</span>
              <Select value={severity} onValueChange={(v) => setSeverity(v as any)}>
                <SelectTrigger className="w-36 bg-white/5 border-white/10 text-white" data-testid="select-severity">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mild">Mild</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="severe">Severe</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleAnalyze} disabled={symptoms.length === 0 || analyzeMutation.isPending}
              data-testid="button-analyze-symptoms" className="w-full font-bold text-[#0A0F1C] py-3"
              style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
              {analyzeMutation.isPending ? (
                <span className="flex items-center gap-2"><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}><Brain size={16} /></motion.div> Analyzing...</span>
              ) : (
                <span className="flex items-center gap-2"><Send size={16} /> Analyze with AI</span>
              )}
            </Button>

            {/* Results */}
            <AnimatePresence>
              {result && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="rounded-2xl p-5 space-y-4" style={{ background: riskBg[result.riskLevel as keyof typeof riskBg], border: `1px solid ${riskColors[result.riskLevel as keyof typeof riskColors]}30` }}>
                  {/* Risk level */}
                  <div className="flex items-center gap-3">
                    {result.urgent ? <AlertTriangle size={20} style={{ color: riskColors[result.riskLevel as keyof typeof riskColors] }} /> : <CheckCircle size={20} style={{ color: riskColors[result.riskLevel as keyof typeof riskColors] }} />}
                    <div>
                      <p className="text-white font-bold">Risk Level: <span style={{ color: riskColors[result.riskLevel as keyof typeof riskColors] }}>{result.riskLevel.toUpperCase()}</span></p>
                      <p className="text-white/60 text-sm">{result.aiMessage}</p>
                    </div>
                  </div>

                  {/* Possible conditions */}
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-2">Possible Conditions</p>
                    <div className="space-y-2">
                      {result.possibleConditions.map((c: any, i: number) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: "rgba(0,0,0,0.2)" }}>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <p className="text-white text-sm font-medium">{c.name}</p>
                              <span className="text-white/50 text-xs">{(c.probability * 100).toFixed(0)}%</span>
                            </div>
                            <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
                              <motion.div className="h-full rounded-full" style={{ background: "#00D4AA" }}
                                initial={{ width: 0 }} animate={{ width: `${c.probability * 100}%` }} transition={{ duration: 1, delay: i * 0.1 }} />
                            </div>
                            <p className="text-white/40 text-xs mt-1">{c.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <p className="text-white/60 text-xs uppercase tracking-wider mb-2">Recommendations</p>
                    <div className="space-y-1">
                      {result.recommendations.map((r: string, i: number) => (
                        <div key={i} className="flex items-start gap-2">
                          <ChevronRight size={14} className="mt-0.5 shrink-0" style={{ color: "#00D4AA" }} />
                          <p className="text-white/70 text-sm">{r}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* History panel */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6" data-testid="card-symptom-history">
            <h2 className="text-white font-bold mb-4">Check History</h2>
            <div className="space-y-3">
              {!history || history.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-8">No previous checks</p>
              ) : history.slice(0, 8).map(h => (
                <div key={h.id} className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}
                  data-testid={`history-item-${h.id}`}>
                  <div className="flex items-center justify-between mb-1">
                    <Badge style={{ background: riskBg[h.riskLevel as keyof typeof riskBg], color: riskColors[h.riskLevel as keyof typeof riskColors], border: "none" }} className="text-[10px]">
                      {h.riskLevel}
                    </Badge>
                    <span className="text-white/30 text-[10px] flex items-center gap-1"><Clock size={10} />{new Date(h.analyzedAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-white/60 text-xs truncate">{h.symptoms.slice(0, 3).join(", ")}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
