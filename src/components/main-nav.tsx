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
    href: "/dashboard",
    icon: Home,
    label: "Dashboard",
    disabled: false,
  },
  {
    href: "/dashboard",
    icon: FileText,
    label: "Referrals",
    disabled: false,
  },
  {
    href: "#",
    icon: BarChart,
    label: "Analytics",
    disabled: true,
  },
  {
    href: "#",
    icon: Settings,
    label: "Settings",
    disabled: true,
  },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {menuItems.map(({ href, icon: Icon, label, disabled }) => (
        <SidebarMenuItem key={label}>
          <SidebarMenuButton
            asChild
            isActive={pathname === href && href !== '#'}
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
