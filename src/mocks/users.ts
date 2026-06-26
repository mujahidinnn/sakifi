import type { User, RolePermissionMap, Permission } from "@/types";

export const ROLE_PERMISSIONS: RolePermissionMap = {
  admin: [
    "view_articles",
    "manage_articles",
    "view_contracts",
    "manage_contracts",
    "view_calculators",
    "view_transactions",
    "manage_transactions",
    "manage_users",
    "override_permissions",
    "view_reports",
    "manage_settings",
  ],
  manager: [
    "view_articles",
    "manage_articles",
    "view_contracts",
    "manage_contracts",
    "view_calculators",
    "view_transactions",
    "view_reports",
  ],
  employee: [
    "view_articles",
    "view_contracts",
    "view_calculators",
    "view_transactions",
  ],
};

export const MOCK_USERS: User[] = [
  {
    id: "usr-001",
    name: "Ahmad Fauzi",
    email: "ahmad.fauzi@sakifi.id",
    role: "admin",
    department: "Manajemen",
    joinedAt: "2023-01-15",
    permissionOverrides: {},
  },
  {
    id: "usr-002",
    name: "Siti Rahmawati",
    email: "siti.rahmawati@sakifi.id",
    role: "manager",
    department: "Keuangan Syariah",
    joinedAt: "2023-03-22",
    permissionOverrides: {},
  },
  {
    id: "usr-003",
    name: "Muhammad Rizki",
    email: "m.rizki@sakifi.id",
    role: "employee",
    department: "Operasional",
    joinedAt: "2023-06-10",
    permissionOverrides: {},
  },
  {
    id: "usr-004",
    name: "Nur Aisyah",
    email: "nur.aisyah@sakifi.id",
    role: "employee",
    department: "Riset & Pengembangan",
    joinedAt: "2024-01-08",
    permissionOverrides: {
      manage_articles: true, // Admin override: employee can manage articles
    },
  },
  {
    id: "usr-005",
    name: "Hasan Abdullah",
    email: "hasan.ab@sakifi.id",
    role: "manager",
    department: "Kepatuhan Syariah",
    joinedAt: "2023-09-14",
    permissionOverrides: {},
  },
];

export const ALL_PERMISSIONS: Permission[] = [
  "view_articles",
  "manage_articles",
  "view_contracts",
  "manage_contracts",
  "view_calculators",
  "view_transactions",
  "manage_transactions",
  "manage_users",
  "override_permissions",
  "view_reports",
  "manage_settings",
];

export const PERMISSION_LABELS: Record<Permission, string> = {
  view_articles: "Lihat Artikel",
  manage_articles: "Kelola Artikel",
  view_contracts: "Lihat Kontrak",
  manage_contracts: "Kelola Kontrak",
  view_calculators: "Akses Kalkulator",
  view_transactions: "Lihat Transaksi",
  manage_transactions: "Kelola Transaksi",
  manage_users: "Kelola Pengguna",
  override_permissions: "Override Izin",
  view_reports: "Lihat Laporan",
  manage_settings: "Pengaturan Sistem",
};

export const ROLE_LABELS: Record<string, string> = {
  admin: "Administrator",
  manager: "Manajer",
  employee: "Karyawan",
};
