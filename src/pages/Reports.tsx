import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetReports, useGenerateReport, useGetQrCard, getGetReportsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Download, Plus, QrCode, User, Pill, AlertTriangle, Phone } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const REPORT_TYPES = [
  { value: "comprehensive", label: "Comprehensive Health Report" },
  { value: "metrics", label: "Health Metrics Report" },
  { value: "appointments", label: "Appointments Summary" },
  { value: "nutrition", label: "Nutrition Analysis" },
  { value: "fitness", label: "Fitness Progress Report" },
];

export default function Reports() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: reports } = useGetReports();
  const { data: qrCard } = useGetQrCard();
  const [reportType, setReportType] = useState("comprehensive");

  const generateMutation = useGenerateReport({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetReportsQueryKey() });
        toast({ title: "Report generated!", description: "Your health report has been created." });
      },
    },
  });

  return (
    <Layout>
      <div className="p-6 max-w-5xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">Health Reports & QR Card</h1>
          <p className="text-white/40 text-sm">Generate and download your health reports</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Generate Report */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-6 space-y-4" style={{ border: "1px solid rgba(0,212,170,0.1)" }}>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,212,170,0.15)" }}>
                <FileText size={20} style={{ color: "#00D4AA" }} />
              </div>
              <div>
                <p className="text-white font-bold">Generate Report</p>
                <p className="text-white/40 text-xs">Create a detailed health analysis PDF</p>
              </div>
            </div>

            <Select value={reportType} onValueChange={setReportType}>
              <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-report-type"><SelectValue /></SelectTrigger>
              <SelectContent>
                {REPORT_TYPES.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
              </SelectContent>
            </Select>

            <Button onClick={() => generateMutation.mutate({ data: { type: reportType as any } })}
              data-testid="button-generate-report"
              disabled={generateMutation.isPending}
              className="w-full font-bold text-[#0A0F1C]"
              style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
              {generateMutation.isPending ? "Generating..." : (
                <span className="flex items-center gap-2"><Plus size={16} /> Generate Report</span>
              )}
            </Button>

            {/* Report history */}
            <div className="space-y-2">
              {!reports || reports.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-4">No reports generated yet</p>
              ) : reports.slice(0, 5).map(r => (
                <div key={r.id} className="flex items-center justify-between p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.03)" }}
                  data-testid={`report-${r.id}`}>
                  <div className="flex items-center gap-3">
                    <FileText size={14} style={{ color: "#00D4AA" }} />
                    <div>
                      <p className="text-white text-sm font-medium">{r.title}</p>
                      <p className="text-white/30 text-xs">{new Date(r.generatedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <button data-testid={`button-download-${r.id}`} className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-[#00D4AA] transition-colors"
                    style={{ background: "rgba(255,255,255,0.05)" }}>
                    <Download size={13} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* QR Health Card */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-2xl p-6" style={{ border: "1px solid rgba(124,58,237,0.15)" }}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(124,58,237,0.15)" }}>
                <QrCode size={20} style={{ color: "#7C3AED" }} />
              </div>
              <div>
                <p className="text-white font-bold">Emergency QR Card</p>
                <p className="text-white/40 text-xs">Share critical health info in emergencies</p>
              </div>
            </div>

            {qrCard ? (
              <div className="space-y-4">
                {/* Mock QR code */}
                <div className="flex justify-center">
                  <div className="w-32 h-32 rounded-xl flex items-center justify-center"
                    style={{ background: "white", border: "2px solid rgba(124,58,237,0.3)" }}>
                    <div className="grid grid-cols-8 gap-0.5 w-24 h-24">
                      {Array.from({ length: 64 }).map((_, i) => (
                        <div key={i} className="rounded-sm" style={{ background: Math.random() > 0.5 ? "#0A0F1C" : "transparent", width: "100%", aspectRatio: "1" }} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="rounded-xl p-4 space-y-3" style={{ background: "rgba(124,58,237,0.05)", border: "1px solid rgba(124,58,237,0.15)" }}>
                  <div className="flex items-center gap-2">
                    <User size={14} style={{ color: "#7C3AED" }} />
                    <p className="text-white font-bold">{qrCard.name}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-white/40 text-xs">Blood Type</p>
                      <p className="text-white font-medium">{qrCard.bloodType}</p>
                    </div>
                    {qrCard.allergies.length > 0 && (
                      <div>
                        <p className="text-white/40 text-xs flex items-center gap-1"><AlertTriangle size={10} /> Allergies</p>
                        <p className="text-white/80 text-xs">{qrCard.allergies.join(", ")}</p>
                      </div>
                    )}
                    {qrCard.medications.length > 0 && (
                      <div>
                        <p className="text-white/40 text-xs flex items-center gap-1"><Pill size={10} /> Medications</p>
                        <p className="text-white/80 text-xs">{qrCard.medications.join(", ")}</p>
                      </div>
                    )}
                    {qrCard.emergencyContact && (
                      <div>
                        <p className="text-white/40 text-xs flex items-center gap-1"><Phone size={10} /> Emergency</p>
                        <p className="text-white/80 text-xs">{qrCard.emergencyContact}</p>
                      </div>
                    )}
                  </div>
                </div>

                <Button variant="outline" className="w-full border-white/10 text-white/70 hover:text-white" data-testid="button-download-qr">
                  <Download size={14} className="mr-2" /> Download QR Card
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <QrCode size={40} className="mx-auto mb-3 text-white/20" />
                <p className="text-white/30 text-sm">Complete your health profile to generate your QR card</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
