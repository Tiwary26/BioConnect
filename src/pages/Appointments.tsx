import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetAppointments, useGetDoctors, useCreateAppointment, useCancelAppointment, getGetAppointmentsQueryKey } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Calendar, Plus, Video, Phone, MapPin, Clock, Star, X } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const STATUS_COLORS = { scheduled: "#00D4AA", completed: "#00B8D9", cancelled: "#EF4444", no_show: "#F59E0B" };
const STATUS_BG = { scheduled: "rgba(0,212,170,0.1)", completed: "rgba(0,184,217,0.1)", cancelled: "rgba(239,68,68,0.1)", no_show: "rgba(245,158,11,0.1)" };

const TYPE_ICONS = { in_person: MapPin, video: Video, phone: Phone };
const TIMES = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

export default function Appointments() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: appointments, isLoading } = useGetAppointments();
  const { data: doctors } = useGetDoctors({});
  const [bookDialog, setBookDialog] = useState(false);
  const [form, setForm] = useState({ doctorId: "", date: "", time: "09:00 AM", type: "in_person", reason: "" });

  const createMutation = useCreateAppointment({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetAppointmentsQueryKey() });
        setBookDialog(false);
        toast({ title: "Appointment booked!", description: "Your appointment has been scheduled." });
      },
    },
  });

  const cancelMutation = useCancelAppointment({
    mutation: { onSuccess: () => queryClient.invalidateQueries({ queryKey: getGetAppointmentsQueryKey() }) },
  });

  const upcoming = appointments?.filter(a => a.status === "scheduled") ?? [];
  const past = appointments?.filter(a => a.status !== "scheduled") ?? [];

  return (
    <Layout>
      <div className="p-6 max-w-5xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black text-white">Appointments</h1>
            <p className="text-white/40 text-sm">Manage your doctor appointments</p>
          </div>
          <Dialog open={bookDialog} onOpenChange={setBookDialog}>
            <DialogTrigger asChild>
              <Button className="text-[#0A0F1C] font-bold" style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }} data-testid="button-book-appointment">
                <Plus size={16} className="mr-2" /> Book Appointment
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-[#0A0F1C] border-white/10 text-white">
              <DialogHeader><DialogTitle>Book Appointment</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-2">
                <Select value={form.doctorId} onValueChange={v => setForm({ ...form, doctorId: v })}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-doctor"><SelectValue placeholder="Select Doctor" /></SelectTrigger>
                  <SelectContent>
                    {doctors?.map(d => <SelectItem key={d.id} value={String(d.id)}>Dr. {d.name} - {d.specialty}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                  className="bg-white/5 border-white/10 text-white" data-testid="input-date" />
                <Select value={form.time} onValueChange={v => setForm({ ...form, time: v })}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-time"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {TIMES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                  </SelectContent>
                </Select>
                <Select value={form.type} onValueChange={v => setForm({ ...form, type: v })}>
                  <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-type"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="in_person">In-Person</SelectItem>
                    <SelectItem value="video">Video Call</SelectItem>
                    <SelectItem value="phone">Phone Call</SelectItem>
                  </SelectContent>
                </Select>
                <Input placeholder="Reason for visit (optional)" value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })}
                  className="bg-white/5 border-white/10 text-white placeholder:text-white/30" data-testid="input-reason" />
                <Button className="w-full font-bold text-[#0A0F1C]" data-testid="button-confirm-appointment"
                  style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}
                  disabled={!form.doctorId || !form.date || createMutation.isPending}
                  onClick={() => createMutation.mutate({ data: { doctorId: parseInt(form.doctorId), date: form.date, time: form.time, type: form.type as any, reason: form.reason || undefined } })}>
                  {createMutation.isPending ? "Booking..." : "Confirm Booking"}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Upcoming */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-white/60 text-xs uppercase tracking-wider mb-3">Upcoming ({upcoming.length})</h2>
          {upcoming.length === 0 ? (
            <div className="glass-card rounded-2xl p-10 text-center">
              <Calendar size={36} className="mx-auto mb-3 text-white/20" />
              <p className="text-white/30">No upcoming appointments. Book one above!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.map((a, i) => {
                const TypeIcon = TYPE_ICONS[a.type as keyof typeof TYPE_ICONS] || MapPin;
                return (
                  <motion.div key={a.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                    className="glass-card rounded-2xl p-5" style={{ border: "1px solid rgba(0,212,170,0.1)" }}
                    data-testid={`appointment-${a.id}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-black"
                          style={{ background: "rgba(0,212,170,0.1)", color: "#00D4AA" }}>
                          {a.doctor?.name?.charAt(0) ?? "D"}
                        </div>
                        <div>
                          <p className="text-white font-bold">Dr. {a.doctor?.name}</p>
                          <p className="text-white/50 text-sm">{a.doctor?.specialty}</p>
                          <div className="flex items-center gap-3 mt-1 text-white/40 text-xs">
                            <span className="flex items-center gap-1"><Calendar size={11} />{a.date}</span>
                            <span className="flex items-center gap-1"><Clock size={11} />{a.time}</span>
                            <span className="flex items-center gap-1"><TypeIcon size={11} />{a.type.replace(/_/g, " ")}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge style={{ background: STATUS_BG["scheduled"], color: STATUS_COLORS["scheduled"], border: "none" }}>Scheduled</Badge>
                        <button onClick={() => cancelMutation.mutate({ id: a.id })} data-testid={`button-cancel-${a.id}`}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-white/30 hover:text-[#EF4444] transition-colors"
                          style={{ background: "rgba(255,255,255,0.05)" }}>
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                    {a.reason && <p className="text-white/40 text-xs mt-3 pl-18">Reason: {a.reason}</p>}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>

        {/* Past */}
        {past.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="text-white/60 text-xs uppercase tracking-wider mb-3">History ({past.length})</h2>
            <div className="space-y-3">
              {past.slice(0, 5).map(a => (
                <div key={a.id} className="glass-card rounded-2xl p-4 opacity-70" data-testid={`appointment-past-${a.id}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold"
                        style={{ background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)" }}>
                        {a.doctor?.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white/70 font-medium text-sm">Dr. {a.doctor?.name}</p>
                        <p className="text-white/30 text-xs">{a.date} · {a.time}</p>
                      </div>
                    </div>
                    <Badge style={{ background: STATUS_BG[a.status as keyof typeof STATUS_BG], color: STATUS_COLORS[a.status as keyof typeof STATUS_COLORS], border: "none" }}>
                      {a.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
