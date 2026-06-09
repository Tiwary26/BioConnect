import { useEffect } from "react";
import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useGetUserProfile, useGetMe, useUpdateUserProfile, getGetUserProfileQueryKey } from "@workspace/api-client-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { User, Heart, Clock, Activity, Shield } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

const schema = z.object({
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  height: z.number().optional(),
  weight: z.number().optional(),
  bloodType: z.string().optional(),
  allergies: z.string().optional(),
  medications: z.string().optional(),
  medicalConditions: z.string().optional(),
  familyHistory: z.string().optional(),
  emergencyContact: z.string().optional(),
  lifestyle: z.string().optional(),
});

export default function Profile() {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  const { data: me } = useGetMe();
  const { data: profile } = useGetUserProfile();

  const form = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema), defaultValues: {
    dateOfBirth: "", gender: "", height: undefined, weight: undefined,
    bloodType: "", allergies: "", medications: "", medicalConditions: "",
    familyHistory: "", emergencyContact: "", lifestyle: "lightly_active",
  }});

  useEffect(() => {
    if (profile) {
      form.reset({
        dateOfBirth: profile.dateOfBirth ?? "",
        gender: profile.gender ?? "",
        height: profile.height ?? undefined,
        weight: profile.weight ?? undefined,
        bloodType: profile.bloodType ?? "",
        allergies: profile.allergies ?? "",
        medications: profile.medications ?? "",
        medicalConditions: profile.medicalConditions ?? "",
        familyHistory: profile.familyHistory ?? "",
        emergencyContact: profile.emergencyContact ?? "",
        lifestyle: profile.lifestyle ?? "lightly_active",
      });
    }
  }, [profile]);

  const updateMutation = useUpdateUserProfile({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetUserProfileQueryKey() });
        toast({ title: "Profile updated!", description: "Your health profile has been saved." });
      },
    },
  });

  return (
    <Layout>
      <div className="p-6 max-w-4xl space-y-6">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-black text-white">Health Profile</h1>
          <p className="text-white/40 text-sm">Keep your health information up to date for accurate AI analysis</p>
        </motion.div>

        {/* User header */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 flex items-center gap-5"
          style={{ border: "1px solid rgba(0,212,170,0.1)" }}>
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black"
            style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)", color: "#0A0F1C" }}>
            {me?.name?.charAt(0) ?? "U"}
          </div>
          <div>
            <p className="text-white font-black text-lg">{me?.name}</p>
            <p className="text-white/50 text-sm">{me?.email}</p>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(0,212,170,0.1)", color: "#00D4AA" }}>Health Score: {me?.healthScore ?? 75}</span>
              <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(124,58,237,0.1)", color: "#7C3AED" }}>{me?.streak ?? 0} day streak</span>
            </div>
          </div>
        </motion.div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit((d) => updateMutation.mutate({ data: d }))} className="space-y-6">
            {/* Personal Info */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="glass-card rounded-2xl p-6">
              <h2 className="text-white font-bold mb-4 flex items-center gap-2"><User size={16} style={{ color: "#00D4AA" }} /> Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="dateOfBirth" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-xs">Date of Birth</FormLabel>
                    <FormControl><Input type="date" {...field} className="bg-white/5 border-white/10 text-white" data-testid="input-dob" /></FormControl>
                  </FormItem>
                )} />
                <FormField control={form.control} name="gender" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-xs">Gender</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-gender"><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="non_binary">Non-binary</SelectItem>
                          <SelectItem value="prefer_not_to_say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )} />
                <FormField control={form.control} name="height" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-xs">Height (cm)</FormLabel>
                    <FormControl><Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || undefined)} className="bg-white/5 border-white/10 text-white" data-testid="input-height" /></FormControl>
                  </FormItem>
                )} />
                <FormField control={form.control} name="weight" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-xs">Weight (kg)</FormLabel>
                    <FormControl><Input type="number" {...field} onChange={e => field.onChange(parseFloat(e.target.value) || undefined)} className="bg-white/5 border-white/10 text-white" data-testid="input-weight" /></FormControl>
                  </FormItem>
                )} />
                <FormField control={form.control} name="bloodType" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-xs">Blood Type</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-blood-type"><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(bt => <SelectItem key={bt} value={bt}>{bt}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )} />
                <FormField control={form.control} name="lifestyle" render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-white/60 text-xs">Lifestyle</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger className="bg-white/5 border-white/10 text-white" data-testid="select-lifestyle"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="sedentary">Sedentary</SelectItem>
                          <SelectItem value="lightly_active">Lightly Active</SelectItem>
                          <SelectItem value="moderately_active">Moderately Active</SelectItem>
                          <SelectItem value="very_active">Very Active</SelectItem>
                          <SelectItem value="extra_active">Extra Active</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )} />
              </div>
            </motion.div>

            {/* Medical History */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card rounded-2xl p-6">
              <h2 className="text-white font-bold mb-4 flex items-center gap-2"><Heart size={16} style={{ color: "#EF4444" }} /> Medical Information</h2>
              <div className="space-y-4">
                {[
                  { name: "allergies" as const, label: "Known Allergies", placeholder: "e.g., Penicillin, Peanuts" },
                  { name: "medications" as const, label: "Current Medications", placeholder: "e.g., Metformin 500mg, Lisinopril 10mg" },
                  { name: "medicalConditions" as const, label: "Medical Conditions", placeholder: "e.g., Type 2 Diabetes, Hypertension" },
                  { name: "familyHistory" as const, label: "Family Medical History", placeholder: "e.g., Heart disease (father), Diabetes (mother)" },
                  { name: "emergencyContact" as const, label: "Emergency Contact", placeholder: "Name - Phone number" },
                ].map(({ name, label, placeholder }) => (
                  <FormField key={name} control={form.control} name={name} render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/60 text-xs">{label}</FormLabel>
                      <FormControl><Input {...field} placeholder={placeholder} className="bg-white/5 border-white/10 text-white placeholder:text-white/20" data-testid={`input-${name}`} /></FormControl>
                    </FormItem>
                  )} />
                ))}
              </div>
            </motion.div>

            <Button type="submit" disabled={updateMutation.isPending} data-testid="button-save-profile"
              className="w-full font-bold text-[#0A0F1C] py-3"
              style={{ background: "linear-gradient(135deg, #00D4AA, #00B8D9)" }}>
              {updateMutation.isPending ? "Saving..." : "Save Health Profile"}
            </Button>
          </form>
        </Form>
      </div>
    </Layout>
  );
}
