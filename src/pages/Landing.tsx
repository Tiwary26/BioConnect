import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, Brain, Shield, Activity, Users, ChevronRight, Star, Zap, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "50K+", label: "Active Users" },
  { value: "98%", label: "Accuracy Rate" },
  { value: "200+", label: "Expert Doctors" },
  { value: "24/7", label: "AI Support" },
];

const features = [
  { icon: Brain, title: "AI Symptom Analysis", description: "Advanced AI diagnoses your symptoms with 98% accuracy, suggesting conditions and next steps instantly.", color: "#00D4AA" },
  { icon: Shield, title: "Disease Risk Prediction", description: "Predict your risk for diabetes, heart disease, obesity and more using your health data and AI models.", color: "#00B8D9" },
  { icon: Activity, title: "Real-time Health Tracking", description: "Monitor vitals, sleep, hydration, steps and more on a beautiful live dashboard.", color: "#7C3AED" },
  { icon: Users, title: "Expert Doctor Network", description: "Book appointments with top specialists. In-person, video, or phone consultations.", color: "#00D4AA" },
  { icon: Zap, title: "Personalized Nutrition", description: "AI-generated meal plans tailored to your health goals, body metrics and preferences.", color: "#00B8D9" },
  { icon: Lock, title: "Secure & Private", description: "Your health data is encrypted end-to-end. HIPAA-compliant with zero third-party sharing.", color: "#7C3AED" },
];

const testimonials = [
  { name: "Sarah Chen", role: "Software Engineer", text: "BioConnect's AI caught early diabetes risk that I wouldn't have known about otherwise. Life-changing.", rating: 5 },
  { name: "James Okoro", role: "Marathon Runner", text: "The fitness tracking and personalized nutrition plans helped me cut 8 minutes off my marathon time.", rating: 5 },
  { name: "Dr. Priya Sharma", role: "Cardiologist", text: "I recommend BioConnect to all my patients for monitoring between visits. The data it collects is invaluable.", rating: 5 },
];

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export default function Landing() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "linear-gradient(135deg, #030712 0%, #0A0F1C 50%, #050B15 100%)" }}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between"
        style={{ background: "rgba(3,7,18,0.8)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
            <Heart className="w-4 h-4 text-white" />
          </div>
          <span className="text-white font-bold text-lg tracking-tight">BioConnect <span style={{ color: "#00D4AA" }}>AI</span></span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-white/70 hover:text-white" data-testid="link-login">Login</Button>
          </Link>
          <Link href="/register">
            <Button data-testid="link-register" className="text-[#0A0F1C] font-semibold"
              style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Animated BG orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #00D4AA, transparent)" }}
          />
          <motion.div
            animate={{ x: [0, -25, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10 blur-3xl"
            style={{ background: "radial-gradient(circle, #7C3AED, transparent)" }}
          />
          <motion.div
            animate={{ x: [0, 15, 0], y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-1/2 right-1/3 w-64 h-64 rounded-full opacity-8 blur-3xl"
            style={{ background: "radial-gradient(circle, #00B8D9, transparent)" }}
          />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.div {...fadeInUp} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
              style={{ background: "rgba(0,212,170,0.1)", border: "1px solid rgba(0,212,170,0.3)", color: "#00D4AA" }}>
              <Zap size={12} /> AI-Powered Preventive Healthcare
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white leading-tight mb-6"
          >
            Your Health,{" "}
            <span style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Predicted.
            </span>
            <br />
            Protected.{" "}
            <span style={{ background: "linear-gradient(135deg, #7C3AED, #00B8D9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Optimized.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            The most advanced AI health platform. Monitor vitals in real-time, predict disease risks before they happen, analyze symptoms instantly, and connect with top doctors — all in one beautiful interface.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/register">
              <Button size="lg" data-testid="button-hero-cta" className="text-[#0A0F1C] font-bold px-8 py-4 text-base"
                style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
                Start Free Today <ChevronRight size={18} className="ml-1" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/5 px-8">
                View Demo
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="glass-card rounded-2xl p-5 text-center"
              >
                <div className="text-3xl font-black mb-1"
                  style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {stat.value}
                </div>
                <div className="text-white/50 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Everything Your Health Needs
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            A complete health OS — from morning vitals to AI diagnosis, from meal planning to doctor bookings.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="glass-card rounded-2xl p-6 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${feature.color}15`, border: `1px solid ${feature.color}30` }}>
                <feature.icon size={22} style={{ color: feature.color }} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24" style={{ background: "rgba(0,0,0,0.3)" }}>
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl font-black text-white text-center mb-12"
          >
            Trusted by Thousands
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="glass-card rounded-2xl p-6"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={14} fill="#00D4AA" className="text-[#00D4AA]" />
                  ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed mb-5">"{t.text}"</p>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto glass-card rounded-3xl p-12"
          style={{ border: "1px solid rgba(0,212,170,0.2)" }}
        >
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
            <Heart size={28} className="text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4">Ready to Own Your Health?</h2>
          <p className="text-white/50 mb-8">Join 50,000+ people taking control of their health with BioConnect AI.</p>
          <Link href="/register">
            <Button size="lg" className="text-[#0A0F1C] font-bold px-10"
              style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
              Start for Free Today <ChevronRight size={18} className="ml-1" />
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 px-6 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <Heart size={16} style={{ color: "#00D4AA" }} />
          <span className="text-white font-semibold">BioConnect AI</span>
        </div>
        <p className="text-white/30 text-sm">2026 BioConnect AI. All rights reserved. For informational purposes only.</p>
      </footer>
    </div>
  );
}
