// src/app/dashboard/layout.tsx
'use client';
import { DashboardHeader } from "@/components/dashboard-header";
import { MainNav } from "@/components/main-nav";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { FileText } from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <SidebarTrigger className="group-data-[collapsible=icon]:hidden" />
            <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg">
              <FileText />
              <span className="group-data-[collapsible=icon]:hidden">
                Zen AI FAX
              </span>
            </Link>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex flex-col">
        <DashboardHeader />
        <main className="flex-1">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
