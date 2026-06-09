import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Heart, User, Mail, Lock, ArrowRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useRegister } from "@workspace/api-client-react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default function Register() {
  const [, setLocation] = useLocation();
  const { setToken } = useAuth();
  const { toast } = useToast();

  const form = useForm({ resolver: zodResolver(schema), defaultValues: { name: "", email: "", password: "" } });

  const registerMutation = useRegister({
    mutation: {
      onSuccess: (data) => {
        setToken(data.token);
        setLocation("/dashboard");
        toast({ title: "Welcome to BioConnect AI!", description: "Your account has been created." });
      },
      onError: () => {
        toast({ title: "Registration failed", description: "This email may already be in use.", variant: "destructive" });
      },
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: "linear-gradient(135deg, #030712 0%, #0A0F1C 60%, #050B15 100%)" }}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.08, 0.05] }} transition={{ duration: 7, repeat: Infinity }}
          className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full blur-3xl" style={{ background: "radial-gradient(#00B8D9, transparent)" }} />
        <motion.div animate={{ scale: [1, 1.1, 1], opacity: [0.04, 0.07, 0.04] }} transition={{ duration: 9, repeat: Infinity, delay: 3 }}
          className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl" style={{ background: "radial-gradient(#7C3AED, transparent)" }} />
      </div>

      <motion.div initial={{ opacity: 0, y: 30, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.5 }}
        className="relative w-full max-w-md">
        <div className="glass-card rounded-3xl p-8" style={{ border: "1px solid rgba(0,184,217,0.15)" }}>
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: "linear-gradient(135deg, #00B8D9, #7C3AED)" }}>
              <Heart className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white">Create account</h1>
            <p className="text-white/50 text-sm mt-1">Start your AI health journey today</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit((d) => registerMutation.mutate({ data: d }))} className="space-y-4">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/70 text-sm">Full Name</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                      <Input {...field} placeholder="John Doe" data-testid="input-name"
                        className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00B8D9]" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white/70 text-sm">Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                      <Input {...field} type="email" placeholder="you@example.com" data-testid="input-email"
                        className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00B8D9]" />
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
                      <Input {...field} type="password" placeholder="Min 8 characters" data-testid="input-password"
                        className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/30 focus:border-[#00B8D9]" />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <Button type="submit" data-testid="button-register" className="w-full font-bold text-[#0A0F1C] py-3"
                style={{ background: "linear-gradient(135deg, #00B8D9, #7C3AED)" }}
                disabled={registerMutation.isPending}>
                {registerMutation.isPending ? "Creating account..." : (
                  <span className="flex items-center gap-2">Create Account <ArrowRight size={16} /></span>
                )}
              </Button>
            </form>
          </Form>

          <p className="text-center text-white/40 text-sm mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-[#00B8D9] hover:underline font-medium">Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
