import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  ArrowLeftRight,
  Calculator,
  FileText,
  Users,
  Settings,
  ChevronLeft,
  Landmark,
  Shield,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SakifiLogo } from "@/components/SakifiLogo";
import type { AuthMock } from "@/hooks/useAuthMock";

interface SidebarProps {
  auth: AuthMock;
  collapsed: boolean;
  onCollapse: () => void;
}

const NAV_ITEMS = [
  {
    section: "Utama",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        permission: null,
      },
    ],
  },
  {
    section: "Pengetahuan",
    items: [
      {
        label: "Artikel & Edukasi",
        href: "/articles",
        icon: BookOpen,
        permission: "view_articles" as const,
      },
      {
        label: "Panduan Transaksi",
        href: "/transactions",
        icon: ArrowLeftRight,
        permission: "view_transactions" as const,
      },
    ],
  },
  {
    section: "Alat Bantu",
    items: [
      {
        label: "Kalkulator Syariah",
        href: "/calculators",
        icon: Calculator,
        permission: "view_calculators" as const,
      },
      {
        label: "Pusat Dokumen",
        href: "/contracts",
        icon: FileText,
        permission: "view_contracts" as const,
      },
    ],
  },
  {
    section: "Administrasi",
    items: [
      {
        label: "Manajemen Pengguna",
        href: "/settings/users",
        icon: Users,
        permission: "manage_users" as const,
      },
      {
        label: "Izin & Peran",
        href: "/settings/permissions",
        icon: Shield,
        permission: "override_permissions" as const,
      },
      {
        label: "Pengaturan",
        href: "/settings",
        icon: Settings,
        permission: "manage_settings" as const,
      },
    ],
  },
];

export function Sidebar({ auth, collapsed, onCollapse }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div
        className={cn(
          "flex items-center border-b border-sidebar-border shrink-0",
          collapsed ? "h-16 justify-center px-0" : "h-16 px-5 gap-3",
        )}
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-gold flex items-center justify-center shrink-0 shadow-gold">
          <Landmark className="w-4 h-4 text-accent-foreground" />
        </div>
        {!collapsed && <SakifiLogo className="w-24 text-sidebar-foreground" />}
      </div>

      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        {NAV_ITEMS.map((group) => {
          const visibleItems = group.items.filter(
            (item) => !item.permission || auth.can(item.permission),
          );
          if (visibleItems.length === 0) return null;

          return (
            <div key={group.section}>
              {!collapsed && (
                <p className="px-2 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/40 select-none">
                  {group.section}
                </p>
              )}
              <ul className="space-y-0.5">
                {visibleItems.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/dashboard"
                      ? location.pathname === "/dashboard" ||
                        location.pathname === "/"
                      : location.pathname.startsWith(item.href);

                  return (
                    <li key={item.href}>
                      <NavLink
                        to={item.href}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors duration-150 group",
                          collapsed ? "justify-center" : "",
                          isActive
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                        )}
                        title={collapsed ? item.label : undefined}
                      >
                        <Icon
                          className={cn(
                            "shrink-0 transition-colors",
                            collapsed ? "w-5 h-5" : "w-4 h-4",
                            isActive
                              ? "text-sidebar-primary"
                              : "text-sidebar-foreground/50 group-hover:text-sidebar-primary",
                          )}
                        />
                        {!collapsed && (
                          <span className="truncate">{item.label}</span>
                        )}
                        {!collapsed && isActive && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-sidebar-primary shrink-0" />
                        )}
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-2 shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-2.5 px-2 py-2 mb-1 rounded-lg bg-sidebar-accent/40">
            <div className="w-7 h-7 rounded-full bg-gradient-gold flex items-center justify-center shrink-0">
              <span className="text-accent-foreground text-xs font-bold">
                {auth.currentUser?.name?.charAt(0) ?? "A"}
              </span>
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sidebar-foreground text-xs font-semibold truncate">
                {auth.currentUser?.name}
              </p>
              <p className="text-sidebar-foreground/50 text-[10px] capitalize truncate">
                {auth.currentUser?.role === "admin"
                  ? "Administrator"
                  : auth.currentUser?.role === "manager"
                    ? "Manajer"
                    : "Karyawan"}
              </p>
            </div>
          </div>
        )}
        <button
          onClick={onCollapse}
          className={cn(
            "w-full flex items-center justify-center rounded-lg py-1.5 text-sidebar-foreground/40 hover:text-sidebar-foreground hover:bg-sidebar-accent/60 transition-colors duration-150",
            collapsed ? "" : "gap-2 text-xs",
          )}
          title={collapsed ? "Buka sidebar" : "Tutup sidebar"}
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 transition-transform duration-300",
              collapsed ? "rotate-180" : "",
            )}
          />
          {!collapsed && <span>Tutup</span>}
        </button>
      </div>
    </aside>
  );
}
