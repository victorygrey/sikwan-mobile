import { Role, Division, User } from "../types";

export const MOCK_USERS: User[] = [
  {
    id: "1",
    name: "Budi Santoso",
    email: "budi@company.com",
    role: Role.STAFF,
    division: Division.OPERASIONAL,
    employeeId: "EMP001",
    photoUrl: "https://picsum.photos/seed/budi/200",
    isMarketing: false,
  },
  {
    id: "2",
    name: "Siska Amelia",
    email: "siska@company.com",
    role: Role.STAFF,
    division: Division.MARKETING,
    employeeId: "EMP002",
    photoUrl: "https://picsum.photos/seed/siska/200",
    isMarketing: true,
  },
  {
    id: "3",
    name: "Andi Wijaya",
    email: "andi@company.com",
    role: Role.MANAGER,
    division: Division.IT,
    employeeId: "MGR001",
    photoUrl: "https://picsum.photos/seed/andi/200",
    isMarketing: false,
  },
  {
    id: "4",
    name: "Admin Utama",
    email: "admin@company.com",
    role: Role.ADMIN,
    division: Division.IT,
    employeeId: "ADM001",
    photoUrl: "https://picsum.photos/seed/admin/200",
    isMarketing: false,
  },
];

export const APP_THEME = {
  primary: "#4f46e5", // indigo-600
  secondary: "#475569", // slate-600
  accent: "#3b82f6", // blue-500
  success: "#10b981", // emerald-500
  error: "#f43f5e", // rose-500
  warning: "#f59e0b", // amber-500
  background: "#f8fafc", // slate-50
  card: "#ffffff",
};
