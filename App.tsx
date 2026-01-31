import "./global.css";
import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StatusBar } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import {
  User,
  AttendanceRecord,
  LeaveRequest,
  OvertimeRequest,
} from "./src/types";
import { MOCK_USERS } from "./src/constants";
import LoginView from "./src/views/LoginView";
import DashboardView from "./src/views/DashboardView";
import AttendanceView from "./src/views/AttendanceView";
import RequestView from "./src/views/RequestView";
import ProfileView from "./src/views/ProfileView";
import TimesheetView from "./src/views/TimesheetView";
import VisitView from "./src/views/VisitView";
import ApprovalView from "./src/views/ApprovalView";
import {
  Home,
  Camera,
  FileText,
  User as UserIcon,
  Clock,
  MapPin,
  CheckCircle2,
} from "lucide-react-native";
import { supabase } from "./src/services/supabaseClient";
import { Role, Division } from "./src/types";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>("home");
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [overtimeRequests, setOvertimeRequests] = useState<OvertimeRequest[]>(
    [],
  );

  useEffect(() => {
    const checkSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session) {
          fetchProfile(session.user.id);
        }
      } catch (error) {
        console.error("Error checking session:", error);
      }
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      if (session) {
        fetchProfile(session.user.id);
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
      return;
    }

    if (data) {
      setUser({
        id: data.id,
        name: data.name,
        email: data.email,
        role: data.role as Role,
        division: data.division as Division,
        employeeId: data.employee_id,
        photoUrl: data.photo_url || undefined,
        isMarketing: data.is_marketing,
      });
    }
  };

  const handleLogin = async (email: string, password?: string) => {
    if (!password) {
      const foundUser = MOCK_USERS.find((u) => u.email === email);
      if (foundUser) {
        setUser(foundUser);
      } else {
        alert("User tidak ditemukan.");
      }
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    if (data.user) {
      await fetchProfile(data.user.id);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setActiveTab("home");
  };

  if (!user) {
    return <LoginView onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <DashboardView
            user={user}
            attendance={attendance}
            setActiveTab={setActiveTab}
          />
        );
      case "attendance":
        return (
          <AttendanceView
            user={user}
            attendance={attendance}
            onAddRecord={(record) => setAttendance([record, ...attendance])}
          />
        );
      case "requests":
        return (
          <RequestView
            user={user}
            onAddLeave={(req) => setLeaveRequests([req, ...leaveRequests])}
            onAddOvertime={(req) =>
              setOvertimeRequests([req, ...overtimeRequests])
            }
            leaveRequests={leaveRequests.filter((r) => r.userId === user.id)}
            overtimeRequests={overtimeRequests.filter(
              (r) => r.userId === user.id,
            )}
          />
        );
      case "timesheet":
        return <TimesheetView user={user} />;
      case "visits":
        return <VisitView user={user} />;
      case "approvals":
        return <ApprovalView user={user} />;
      case "profile":
        return <ProfileView user={user} onLogout={handleLogout} />;
      default:
        return (
          <DashboardView
            user={user}
            attendance={attendance}
            setActiveTab={setActiveTab}
          />
        );
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-slate-50">
        <StatusBar barStyle="dark-content" />
        <View className="flex-1">{renderContent()}</View>

        {/* Bottom Navigation */}
        <View className="flex-row bg-white/80 backdrop-blur-md border-t border-slate-100 py-4 px-2 justify-around items-center">
          <TouchableOpacity
            onPress={() => setActiveTab("home")}
            className="items-center flex-1 justify-center"
          >
            <Home
              size={24}
              color={activeTab === "home" ? "#4f46e5" : "#94a3b8"}
              strokeWidth={activeTab === "home" ? 2.5 : 2}
            />
            <Text
              className={`text-[9px] font-black mt-1 uppercase ${activeTab === "home" ? "text-indigo-600" : "text-slate-400"}`}
            >
              Beranda
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActiveTab("attendance")}
            className="items-center flex-1 justify-center"
          >
            <Camera
              size={24}
              color={activeTab === "attendance" ? "#4f46e5" : "#94a3b8"}
              strokeWidth={activeTab === "attendance" ? 2.5 : 2}
            />
            <Text
              className={`text-[9px] font-black mt-1 uppercase ${activeTab === "attendance" ? "text-indigo-600" : "text-slate-400"}`}
            >
              Absensi
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActiveTab("requests")}
            className="items-center flex-1 justify-center"
          >
            <FileText
              size={24}
              color={activeTab === "requests" ? "#4f46e5" : "#94a3b8"}
              strokeWidth={activeTab === "requests" ? 2.5 : 2}
            />
            <Text
              className={`text-[9px] font-black mt-1 uppercase ${activeTab === "requests" ? "text-indigo-600" : "text-slate-400"}`}
            >
              Laporan
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setActiveTab("timesheet")}
            className="items-center flex-1 justify-center"
          >
            <Clock
              size={24}
              color={activeTab === "timesheet" ? "#4f46e5" : "#94a3b8"}
              strokeWidth={activeTab === "timesheet" ? 2.5 : 2}
            />
            <Text
              className={`text-[9px] font-black mt-1 uppercase ${activeTab === "timesheet" ? "text-indigo-600" : "text-slate-400"}`}
            >
              Tugas
            </Text>
          </TouchableOpacity>

          {user.isMarketing && (
            <TouchableOpacity
              onPress={() => setActiveTab("visits")}
              className="items-center flex-1 justify-center"
            >
              <MapPin
                size={24}
                color={activeTab === "visits" ? "#4f46e5" : "#94a3b8"}
                strokeWidth={activeTab === "visits" ? 2.5 : 2}
              />
              <Text
                className={`text-[9px] font-black mt-1 uppercase ${activeTab === "visits" ? "text-indigo-600" : "text-slate-400"}`}
              >
                Visit
              </Text>
            </TouchableOpacity>
          )}

          {(user.role === Role.MANAGER || user.role === Role.ADMIN) && (
            <TouchableOpacity
              onPress={() => setActiveTab("approvals")}
              className="items-center flex-1 justify-center"
            >
              <CheckCircle2
                size={24}
                color={activeTab === "approvals" ? "#4f46e5" : "#94a3b8"}
                strokeWidth={activeTab === "approvals" ? 2.5 : 2}
              />
              <Text
                className={`text-[9px] font-black mt-1 uppercase ${activeTab === "approvals" ? "text-indigo-600" : "text-slate-400"}`}
              >
                Approval
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={() => setActiveTab("profile")}
            className="items-center flex-1 justify-center"
          >
            <UserIcon
              size={24}
              color={activeTab === "profile" ? "#4f46e5" : "#94a3b8"}
              strokeWidth={activeTab === "profile" ? 2.5 : 2}
            />
            <Text
              className={`text-[9px] font-black mt-1 uppercase ${activeTab === "profile" ? "text-indigo-600" : "text-slate-400"}`}
            >
              Profil
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
