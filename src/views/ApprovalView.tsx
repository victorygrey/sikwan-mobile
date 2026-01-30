import React, { useState, useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, Alert } from "react-native";
import {
  User,
  LeaveRequest,
  OvertimeRequest,
  ClientVisit,
  Timesheet,
} from "../types";
import { supabase } from "../services/supabaseClient";
import {
  CheckCircle2,
  XCircle,
  FileText,
  Clock,
  MapPin,
  Calendar,
} from "lucide-react-native";

interface ApprovalViewProps {
  user: User;
}

const ApprovalView: React.FC<ApprovalViewProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<
    "leave" | "overtime" | "visit" | "timesheet"
  >("leave");
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [overtimeRequests, setOvertimeRequests] = useState<OvertimeRequest[]>(
    [],
  );
  const [visits, setVisits] = useState<ClientVisit[]>([]);
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllRequests();
  }, []);

  const fetchAllRequests = async () => {
    // Fetch Leave Requests
    const { data: leaveData } = await supabase
      .from("leave_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (leaveData) {
      setLeaveRequests(
        leaveData.map((lr: any) => ({
          id: lr.id,
          userId: lr.user_id,
          userName: lr.user_name,
          type: lr.type as "sick" | "leave" | "permit",
          startDate: lr.start_date,
          endDate: lr.end_date,
          reason: lr.reason,
          status: lr.status,
        })),
      );
    }

    // Fetch Overtime Requests
    const { data: overtimeData } = await supabase
      .from("overtime_requests")
      .select("*")
      .order("created_at", { ascending: false });

    if (overtimeData) {
      setOvertimeRequests(
        overtimeData.map((or: any) => ({
          id: or.id,
          userId: or.user_id,
          userName: or.user_name,
          date: or.date,
          startTime: or.start_time,
          endTime: or.end_time,
          description: or.description,
          status: or.status,
        })),
      );
    }

    // Fetch Client Visits
    const { data: visitsData } = await supabase
      .from("client_visits")
      .select("*")
      .order("created_at", { ascending: false });

    if (visitsData) {
      setVisits(
        visitsData.map((v: any) => ({
          id: v.id,
          userId: v.user_id,
          userName: v.user_name,
          clientName: v.client_name,
          purpose: v.purpose,
          location: v.location,
          date: v.date,
          status: v.status,
        })),
      );
    }

    // Fetch Timesheets
    const { data: timesheetsData } = await supabase
      .from("timesheets")
      .select("*")
      .order("created_at", { ascending: false });

    if (timesheetsData) {
      setTimesheets(
        timesheetsData.map((ts: any) => ({
          id: ts.id,
          userId: ts.user_id,
          type: ts.type as "daily" | "monthly",
          tasks: ts.tasks,
          date: ts.date,
          status: ts.status,
        })),
      );
    }

    setLoading(false);
  };

  const updateStatus = async (
    id: string,
    type: "leave" | "overtime" | "visit" | "timesheet",
    status: "approved" | "rejected",
  ) => {
    try {
      let tableName = "";
      switch (type) {
        case "leave":
          tableName = "leave_requests";
          break;
        case "overtime":
          tableName = "overtime_requests";
          break;
        case "visit":
          tableName = "client_visits";
          break;
        case "timesheet":
          tableName = "timesheets";
          break;
      }

      const { error } = await supabase
        .from(tableName)
        .update({ status })
        .eq("id", id);

      if (error) throw error;

      // Update local state
      switch (type) {
        case "leave":
          setLeaveRequests((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status } : r)),
          );
          break;
        case "overtime":
          setOvertimeRequests((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status } : r)),
          );
          break;
        case "visit":
          setVisits((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status } : r)),
          );
          break;
        case "timesheet":
          setTimesheets((prev) =>
            prev.map((r) => (r.id === id ? { ...r, status } : r)),
          );
          break;
      }

      Alert.alert(
        "Berhasil",
        `Pengajuan berhasil ${status === "approved" ? "disetujui" : "ditolak"}!`,
      );
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  const ApprovalCard = ({
    item,
    type,
  }: {
    item: any;
    type: "leave" | "overtime" | "visit" | "timesheet";
  }) => (
    <View className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-4">
      <View className="flex-row justify-between items-start mb-4">
        <View className="flex-1">
          <View className="w-10 h-10 rounded-2xl bg-indigo-50 items-center justify-center mb-2">
            <Text className="text-sm font-black text-indigo-600">
              {item.userName?.[0] || "U"}
            </Text>
          </View>
          <Text className="text-sm font-black text-slate-800 uppercase">
            {item.userName || "Staff"}
          </Text>
          <Text className="text-[10px] text-indigo-600 font-black uppercase tracking-widest mt-1">
            {type === "leave"
              ? item.type === "sick"
                ? "Sakit"
                : item.type === "leave"
                  ? "Cuti"
                  : "Izin"
              : type === "overtime"
                ? "Lembur"
                : type === "visit"
                  ? "Visit"
                  : `Timesheet ${item.type === "daily" ? "Harian" : "Bulanan"}`}
          </Text>
        </View>
        <View className="items-end">
          <View className="flex-row items-center">
            <Calendar size={10} color="#94a3b8" />
            <Text className="text-[10px] text-slate-400 font-bold ml-1">
              {type === "leave" ? item.startDate : item.date}
            </Text>
          </View>
        </View>
      </View>

      <View className="p-4 bg-slate-50 rounded-2xl mb-4">
        <Text className="text-xs text-slate-600 leading-relaxed font-medium">
          {type === "leave" && item.reason}
          {type === "overtime" &&
            `Waktu: ${item.startTime} - ${item.endTime}. ${item.description}`}
          {type === "visit" &&
            `Klien: ${item.clientName} (${item.location || "Lokasi tidak dicatat"}). Tujuan: ${item.purpose}`}
          {type === "timesheet" &&
            item.tasks?.map((t: any) => t.task).join(", ")}
        </Text>
      </View>

      {item.status === "pending" ? (
        <View className="flex-row space-x-2">
          <TouchableOpacity
            onPress={() => updateStatus(item.id, type, "rejected")}
            className="flex-1 py-3 border border-rose-100 bg-rose-50 rounded-xl items-center active:scale-95"
          >
            <Text className="text-[11px] font-bold text-rose-600 uppercase tracking-widest">
              Tolak
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => updateStatus(item.id, type, "approved")}
            className="flex-1 py-3 bg-indigo-600 rounded-xl items-center active:scale-95"
          >
            <Text className="text-[11px] font-bold text-white uppercase tracking-widest">
              Setujui
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View
          className={`py-3 rounded-xl items-center ${
            item.status === "approved" ? "bg-emerald-100" : "bg-rose-100"
          }`}
        >
          <Text
            className={`text-[10px] font-black uppercase tracking-[0.2em] ${
              item.status === "approved" ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {item.status === "approved" ? "DISETUJUI" : "DITOLAK"}
          </Text>
        </View>
      )}
    </View>
  );

  const getCurrentData = () => {
    switch (activeTab) {
      case "leave":
        return leaveRequests;
      case "overtime":
        return overtimeRequests;
      case "visit":
        return visits;
      case "timesheet":
        return timesheets;
    }
  };

  const getPendingCount = (
    type: "leave" | "overtime" | "visit" | "timesheet",
  ) => {
    switch (type) {
      case "leave":
        return leaveRequests.filter((r) => r.status === "pending").length;
      case "overtime":
        return overtimeRequests.filter((r) => r.status === "pending").length;
      case "visit":
        return visits.filter((r) => r.status === "pending").length;
      case "timesheet":
        return timesheets.filter((r) => r.status === "pending").length;
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6 space-y-6">
        <View>
          <Text className="text-3xl font-black text-slate-900 mb-2">
            Approval Manager
          </Text>
          <Text className="text-slate-400 font-medium pb-2">
            Review dan validasi seluruh pengajuan dari anggota tim
          </Text>
        </View>

        {/* Tab Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="flex-row space-x-3"
        >
          {[
            { id: "leave", label: "Izin & Cuti" },
            { id: "overtime", label: "Lembur" },
            { id: "visit", label: "Kunjungan" },
            { id: "timesheet", label: "Timesheet" },
          ].map((tab) => {
            const count = getPendingCount(tab.id as any);
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 rounded-2xl border flex-row items-center space-x-2 ${
                  activeTab === tab.id
                    ? "bg-indigo-600 border-indigo-600"
                    : "bg-white border-slate-200"
                }`}
              >
                <Text
                  className={`text-xs font-bold uppercase ${
                    activeTab === tab.id ? "text-white" : "text-slate-500"
                  }`}
                >
                  {tab.label}
                </Text>
                {count > 0 && (
                  <View
                    className={`px-2 py-0.5 rounded-lg ${
                      activeTab === tab.id ? "bg-white" : "bg-rose-500"
                    }`}
                  >
                    <Text
                      className={`text-[9px] font-black ${
                        activeTab === tab.id ? "text-indigo-600" : "text-white"
                      }`}
                    >
                      {count}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Approval Cards */}
        <View>
          {getCurrentData().length > 0 ? (
            getCurrentData().map((item) => (
              <ApprovalCard key={item.id} item={item} type={activeTab} />
            ))
          ) : (
            <View className="py-32 items-center bg-white rounded-[40px] border border-dashed border-slate-200">
              <View className="w-20 h-20 bg-slate-50 rounded-full items-center justify-center mb-4">
                <FileText size={40} color="#cbd5e1" strokeWidth={1} />
              </View>
              <Text className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                Tidak ada pengajuan
              </Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

export default ApprovalView;
