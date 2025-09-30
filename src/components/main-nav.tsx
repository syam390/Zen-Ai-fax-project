"use client";

import {
  Home,
  FileText,
  Settings,
  BarChart,
} from "lucide-react";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { usePathname } from "next/navigation";
import Link from "next/link";

const menuItems = [
  {
    id: "dashboard",
    href: "/dashboard",
    icon: Home,
    label: "Dashboard",
    disabled: false,
  },
  {
    id: "referrals",
    href: "/dashboard/referrals",
    icon: FileText,
    label: "Referrals",
    disabled: false,
  },
  {
    id: "analytics",
    href: "/dashboard/analytics",
    icon: BarChart,
    label: "Analytics",
    disabled: false,
  },
  {
    id: "settings",
    href: "/dashboard/settings",
    icon: Settings,
    label: "Settings",
    disabled: false,
  },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {menuItems.map(({ id, href, icon: Icon, label, disabled }) => (
        <SidebarMenuItem key={id}>
          <SidebarMenuButton
            asChild
            isActive={pathname === href && !disabled}
            tooltip={label}
            disabled={disabled}
            aria-disabled={disabled}
          >
            <Link href={href}>
              <Icon />
              <span>{label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
