"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Building2, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ClientInfo } from "@/lib/types";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  company: z.string().min(1, "Company name is required"),
  phone: z.string().optional(),
});

interface ClientInfoStepProps {
  onSubmit: (data: ClientInfo) => void;
  formId: string;
}

export function ClientInfoStep({ onSubmit, formId }: ClientInfoStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientInfo>({ resolver: zodResolver(schema) });

  const fields = [
    {
      id: "client-name",
      name: "name" as const,
      label: "Full Name",
      placeholder: "Sarah Johnson",
      icon: User,
      type: "text",
    },
    {
      id: "client-email",
      name: "email" as const,
      label: "Email Address",
      placeholder: "sarah@company.com",
      icon: Mail,
      type: "email",
    },
    {
      id: "client-company",
      name: "company" as const,
      label: "Company / Organization",
      placeholder: "Acme Corp",
      icon: Building2,
      type: "text",
    },
    {
      id: "client-phone",
      name: "phone" as const,
      label: "Phone Number",
      placeholder: "+1 555-0100",
      icon: Phone,
      type: "tel",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white mb-1">Client information</h2>
        <p className="text-sm text-white/50">
          This will appear on your PDF quotation and lead record
        </p>
      </div>

      <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.id}
              className="block text-xs font-semibold text-white/50 mb-1.5"
            >
              {field.label}
              {field.name === "phone" && (
                <span className="ml-1 text-white/25 font-normal">(optional)</span>
              )}
            </label>
            <div className="relative">
              <field.icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/25" />
              <input
                {...register(field.name)}
                id={field.id}
                type={field.type}
                placeholder={field.placeholder}
                className={cn(
                  "w-full rounded-xl border bg-white/3 pl-10 pr-4 py-2.5 text-sm text-white placeholder-white/25",
                  "focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all",
                  errors[field.name]
                    ? "border-red-500/50"
                    : "border-white/10 focus:border-indigo-500/40"
                )}
              />
            </div>
            {errors[field.name] && (
              <p className="text-xs text-red-400 mt-1">{errors[field.name]?.message}</p>
            )}
          </div>
        ))}
      </form>
    </div>
  );
}
