import { Link } from "wouter";
import { motion } from "framer-motion";
import { Heart, Mail, ArrowLeft, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const schema = z.object({ email: z.string().email("Enter a valid email") });

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const form = useForm({ resolver: zodResolver(schema), defaultValues: { email: "" } });

  const handleSubmit = () => {
    setTimeout(() => setSent(true), 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "linear-gradient(135deg, #030712 0%, #0A0F1C 60%, #050B15 100%)" }}>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="w-full max-w-md">
        <div className="glass-card rounded-3xl p-8" style={{ border: "1px solid rgba(124,58,237,0.15)" }}>
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "linear-gradient(135deg, #7C3AED, #00B8D9)" }}>
              <Heart className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white">Reset Password</h1>
            <p className="text-white/50 text-sm mt-1 text-center">Enter your email and we'll send a reset link</p>
          </div>

          {sent ? (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(0,212,170,0.15)", border: "1px solid rgba(0,212,170,0.3)" }}>
                <Send size={28} style={{ color: "#00D4AA" }} />
              </div>
              <p className="text-white font-bold text-lg mb-2">Check your email</p>
              <p className="text-white/50 text-sm">We've sent a password reset link to your email address.</p>
            </motion.div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/70 text-sm">Email Address</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                        <Input {...field} type="email" placeholder="you@example.com" data-testid="input-email"
                          className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#7C3AED]" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <Button type="submit" data-testid="button-send-reset" className="w-full font-bold text-white py-3"
                  style={{ background: "linear-gradient(135deg, #7C3AED, #00B8D9)" }}>
                  Send Reset Link
                </Button>
              </form>
            </Form>
          )}

          <div className="mt-6 text-center">
            <Link href="/login" className="inline-flex items-center gap-1 text-white/40 text-sm hover:text-white/70 transition-colors">
              <ArrowLeft size={14} /> Back to Login
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
