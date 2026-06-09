import { useState } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetDoctors } from "@workspace/api-client-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Search, Star, MapPin, Clock, Video, Phone, User, ChevronRight } from "lucide-react";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";

const SPECIALTIES = ["All", "Cardiologist", "Endocrinologist", "Nutritionist", "Orthopedist", "Neurologist", "General Practitioner"];

export default function Doctors() {
  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");

  const { data: doctors, isLoading } = useGetDoctors({ specialty: specialty !== "All" ? specialty : undefined, search: search || undefined });

  return (
    <Layout>
      <div className="p-6 max-w-6xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">Doctor Directory</h1>
          <p className="text-white/40 text-sm">Find and book appointments with expert doctors</p>
        </motion.div>

        {/* Search + filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search doctors, specialties..."
              data-testid="input-search-doctors"
              className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00D4AA]" />
          </div>
        </div>

        {/* Specialty filters */}
        <div className="flex flex-wrap gap-2">
          {SPECIALTIES.map(s => (
            <button key={s} onClick={() => setSpecialty(s)} data-testid={`filter-${s.toLowerCase()}`}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${specialty === s ? "text-[#0A0F1C]" : "text-white/50 hover:text-white"}`}
              style={specialty === s ? { background: "linear-gradient(135deg, #00D4AA, #00B8D9)" } : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
              {s}
            </button>
          ))}
        </div>

        {/* Doctor grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoading ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-56 rounded-2xl" />) :
           !doctors || doctors.length === 0 ? (
            <div className="col-span-3 text-center py-16">
              <User size={40} className="mx-auto mb-3 text-white/20" />
              <p className="text-white/30">No doctors found</p>
            </div>
           ) : doctors.map((doc, i) => (
            <motion.div key={doc.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-card rounded-2xl p-5" data-testid={`card-doctor-${doc.id}`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center text-xl font-black shrink-0"
                  style={{ background: "linear-gradient(135deg, rgba(0,212,170,0.2), rgba(0,184,217,0.2))", border: "1px solid rgba(0,212,170,0.2)", color: "#00D4AA" }}>
                  {doc.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold truncate">Dr. {doc.name}</p>
                  <p className="text-white/50 text-sm">{doc.specialty}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star size={12} fill="#F59E0B" className="text-[#F59E0B]" />
                    <span className="text-white/70 text-xs font-medium">{doc.rating}</span>
                    <span className="text-white/30 text-xs">({doc.reviewCount})</span>
                  </div>
                </div>
                <Badge className={doc.available ? "bg-[#00D4AA]/10 text-[#00D4AA] border-[#00D4AA]/20" : "bg-white/5 text-white/30 border-white/10"}>
                  {doc.available ? "Available" : "Busy"}
                </Badge>
              </div>

              <div className="space-y-2 mb-4">
                {doc.location && (
                  <div className="flex items-center gap-2 text-white/40 text-xs">
                    <MapPin size={12} />{doc.location}
                  </div>
                )}
                <div className="flex items-center gap-2 text-white/40 text-xs">
                  <Clock size={12} />{doc.experience} years experience
                </div>
                {doc.consultationFee && (
                  <div className="text-[#00D4AA] text-sm font-bold">${doc.consultationFee} / visit</div>
                )}
              </div>

              <div className="flex gap-2">
                <div className="flex gap-1">
                  {(doc.availableSlots ?? []).slice(0, 2).map((slot: string) => (
                    <span key={slot} className="px-2 py-0.5 rounded text-[10px]" style={{ background: "rgba(0,212,170,0.1)", color: "#00D4AA" }}>{slot}</span>
                  ))}
                </div>
                <Link href={`/appointments?doctor=${doc.id}`} className="ml-auto">
                  <Button size="sm" className="text-[#0A0F1C] font-bold text-xs" data-testid={`button-book-${doc.id}`}
                    style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
                    Book <ChevronRight size={12} />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
