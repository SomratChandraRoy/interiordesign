"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";

const formSchema = z.object({
  projectType: z.enum(["Penthouse", "Office", "Showroom"]),
  area: z.enum(["1500-3000", "3000-5000", "5000+"]),
  phone: z.string().regex(/^(?:\+8801|01)[3-9]\d{8}$/, {
    message: "Must be a valid Bangladesh phone number (+880 or 01...)",
  }),
});

type FormData = z.infer<typeof formSchema>;

export default function DiscoveryWizard() {
  const [step, setStep] = useState(1);
  
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  const projectType = useWatch({ control, name: "projectType" });
  const area = useWatch({ control, name: "area" });

  const onSubmit = (data: FormData) => {
    // WhatsApp API Bridge
    const message = `Hello, I'm interested in a ${data.projectType} interior design project. Estimated area is ${data.area} sq ft. My contact number is ${data.phone}.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/8801700000000?text=${encodedMessage}`;
    
    // In a real scenario, we might also send this to an email API route here
    window.open(whatsappUrl, "_blank");
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  return (
    <div className="w-full bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-100">
      <div className="flex justify-between items-center mb-12">
        <div className="flex gap-2">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-300 ${
                step >= i ? "w-12 bg-foreground" : "w-6 bg-gray-200"
              }`}
            />
          ))}
        </div>
        <span className="text-sm font-sans tracking-widest uppercase text-gray-500">Step {step} of 3</span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-serif">What type of space are we designing?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {["Penthouse", "Office", "Showroom"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setValue("projectType", type as "Penthouse" | "Office" | "Showroom", { shouldValidate: true });
                      setTimeout(nextStep, 300);
                    }}
                    className={`p-6 border rounded-xl text-left transition-all duration-300 ${
                      projectType === type 
                        ? "border-foreground bg-foreground text-background" 
                        : "border-gray-200 hover:border-foreground"
                    }`}
                  >
                    <span className="block font-sans font-medium">{type}</span>
                  </button>
                ))}
              </div>
              {errors.projectType && <p className="text-red-500 text-sm mt-2">{errors.projectType.message}</p>}
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-serif">What is the estimated area?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "1,500 - 3,000 sq ft", value: "1500-3000" },
                  { label: "3,000 - 5,000 sq ft", value: "3000-5000" },
                  { label: "5,000+ sq ft", value: "5000+" }
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => {
                      setValue("area", item.value as "1500-3000" | "3000-5000" | "5000+", { shouldValidate: true });
                      setTimeout(nextStep, 300);
                    }}
                    className={`p-6 border rounded-xl text-left transition-all duration-300 ${
                      area === item.value 
                        ? "border-foreground bg-foreground text-background" 
                        : "border-gray-200 hover:border-foreground"
                    }`}
                  >
                    <span className="block font-sans font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
              {errors.area && <p className="text-red-500 text-sm mt-2">{errors.area.message}</p>}
              <button type="button" onClick={prevStep} className="mt-8 text-sm uppercase tracking-widest border-b border-black pb-1">Back</button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h3 className="text-2xl font-serif">How can we reach you?</h3>
              <div className="space-y-4">
                <label className="block text-sm font-sans text-gray-600">Bangladesh Phone Number</label>
                <input
                  {...register("phone")}
                  placeholder="+880 17..."
                  className={`w-full p-4 border rounded-xl font-sans focus:outline-none focus:ring-2 focus:ring-foreground transition-all ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-sm mt-2">{errors.phone.message}</p>}
              </div>
              <div className="flex justify-between items-center pt-8">
                <button type="button" onClick={prevStep} className="text-sm uppercase tracking-widest border-b border-black pb-1">Back</button>
                <button 
                  type="submit" 
                  disabled={!isValid}
                  className="bg-[#8E795E] text-white px-8 py-4 rounded-full font-sans uppercase tracking-widest text-sm disabled:opacity-50 hover:bg-[#7a6750] transition-colors"
                >
                  Start Discovery via WhatsApp
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
