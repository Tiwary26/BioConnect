import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Heart, Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useLogin } from "@workspace/api-client-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

export default function Login() {
  const [, setLocation] = useLocation();
  const { setToken } = useAuth();
  const { toast } = useToast();
  const [showPass, setShowPass] = useState(false);

  const form = useForm({ resolver: zodResolver(schema), defaultValues: { email: "", password: "" } });
  const loginMutation = useLogin({
    mutation: {
      onSuccess: (data) => {
        setToken(data.token);
        setLocation("/dashboard");
      },
      onError: () => {
        toast({ title: "Login failed", description: "Invalid email or password", variant: "destructive" });
      },
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "linear-gradient(135deg, #030712 0%, #0A0F1C 60%, #050B15 100%)" }}>
      {/* BG orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }} transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: "radial-gradient(#00D4AA, transparent)" }} />
        <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.08, 0.05] }} transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: "radial-gradient(#7C3AED, transparent)" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="glass-card rounded-3xl p-8" style={{ border: "1px solid rgba(0,212,170,0.15)" }}>
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
              <Heart className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white">Welcome back</h1>
            <p className="text-white/50 text-sm mt-1">Sign in to your BioConnect AI account</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => loginMutation.mutate({ data: d }))} className="space-y-4">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/70 text-sm">Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                      <Input {...field} type="email" placeholder="you@example.com" data-testid="input-email"
                        className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00D4AA] focus:ring-[#00D4AA]/20" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField control={form.control} name="password" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/70 text-sm">Password</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                      <Input {...field} type={showPass ? "text" : "password"} placeholder="••••••••" data-testid="input-password"
                        className="pl-10 pr-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00D4AA]" />
                      <button type="button" onClick={() => setShowPass(!showPass)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60">
                        {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <div className="text-right">
                <Link href="/forgot-password" className="text-xs text-[#00D4AA] hover:underline">Forgot password?</Link>
              </div>

              <Button type="submit" data-testid="button-login" className="w-full font-bold text-[#0A0F1C] py-3"
                style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}
                disabled={loginMutation.isPending}>
                {loginMutation.isPending ? "Signing in..." : (
                  <span className="flex items-center gap-2">Sign In <ArrowRight size={16} /></span>
                )}
              </Button>
            </form>
          </Form>

          <p className="text-center text-white/40 text-sm mt-6">
            No account?{" "}
            <Link href="/register" className="text-[#00D4AA] hover:underline font-medium">Create one free</Link>
          </p>

          {/* Demo credentials */}
          <div className="mt-6 p-3 rounded-xl text-center" style={{ background: "rgba(0,212,170,0.05)", border: "1px solid rgba(0,212,170,0.1)" }}>
            <p className="text-white/40 text-xs">Demo: <span className="text-[#00D4AA]">admin@bioconnect.ai</span> / <span className="text-[#00D4AA]">password123</span></p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
