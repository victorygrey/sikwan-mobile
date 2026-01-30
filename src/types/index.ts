export enum Role {
  ADMIN = "Administrator",
  MANAGER = "Manager",
  STAFF = "Staff",
  SUB_ADMIN = "Sub Admin",
}

export enum Division {
  IT = "IT (Administrator)",
  MARKETING = "Marketing",
  DIGITAL_MARKETING = "Digital Marketing",
  PDP = "PDP (Produksi, Distribusi dan Percetakan)",
  OPERASIONAL = "Operasional",
  LOGISTIK = "Logistik dan Perdagangan Umum",
  KEUANGAN = "Keuangan",
  HRD = "HRD",
  MANAJEMEN = "Manajemen",
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  division: Division;
  employeeId: string;
  photoUrl?: string;
  isMarketing: boolean;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  checkIn: string | null;
  checkOut: string | null;
  location: { lat: number; lng: number } | null;
  status: "present" | "absent" | "late";
  isLend?: boolean;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  type: "sick" | "leave" | "permit";
  startDate: string;
  endDate: string;
  reason: string;
  status: "pending" | "approved" | "rejected";
}

export interface OvertimeRequest {
  id: string;
  userId: string;
  userName: string;
  date: string;
  startTime: string;
  endTime: string;
  description: string;
  status: "pending" | "approved" | "rejected";
}

export interface ClientVisit {
  id: string;
  userId: string;
  userName: string;
  clientName: string;
  purpose: string;
  location: string;
  date: string;
  status: "pending" | "approved" | "rejected";
}

export interface Timesheet {
  id: string;
  userId: string;
  type: "daily" | "monthly";
  tasks: { task: string; completed: boolean }[];
  date: string;
  status: "pending" | "approved" | "rejected";
}
