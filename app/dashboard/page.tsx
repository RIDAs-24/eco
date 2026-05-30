import type { Metadata } from "next";
import { DashboardClient } from "@/components/dashboard/DashboardClient";

export const metadata: Metadata = {
  title: "Dashboard — ScopeIQ",
  description: "Manage all your client leads, track deal status, and export quotes from your ScopeIQ dashboard.",
};

export default function DashboardPage() {
  return <DashboardClient />;
}
