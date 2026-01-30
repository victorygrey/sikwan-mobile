import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { User, LeaveRequest, OvertimeRequest, Timesheet } from "../types";
import { supabase } from "../services/supabaseClient";
import {
  Plus,
  Clock,
  FileText,
  Send,
  Calendar,
  CheckCircle2,
} from "lucide-react-native";

interface RequestViewProps {
  user: User;
  onAddLeave: (req: LeaveRequest) => void;
  onAddOvertime: (req: OvertimeRequest) => void;
  leaveRequests: LeaveRequest[];
  overtimeRequests: OvertimeRequest[];
}

const RequestView: React.FC<RequestViewProps> = ({
  user,
  onAddLeave,
  onAddOvertime,
  leaveRequests,
  overtimeRequests,
}) => {
  const [tab, setTab] = useState<"leave" | "overtime">("leave");
  const [localLeaveRequests, setLocalLeaveRequests] = useState<LeaveRequest[]>(
    [],
  );
  const [localOvertimeRequests, setLocalOvertimeRequests] = useState<
    OvertimeRequest[]
  >([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [leaveType, setLeaveType] = useState<"sick" | "leave" | "permit">(
    "sick",
  );
  const [leaveDate, setLeaveDate] = useState("");
  const [leaveReason, setLeaveReason] = useState("");
  const [showLeaveForm, setShowLeaveForm] = useState(false);

  const [overtimeDate, setOvertimeDate] = useState("");
  const [overtimeStart, setOvertimeStart] = useState("");
  const [overtimeEnd, setOvertimeEnd] = useState("");
  const [overtimeDesc, setOvertimeDesc] = useState("");
  const [showOvertimeForm, setShowOvertimeForm] = useState(false);

  React.useEffect(() => {
    fetchLeaveRequests();
    fetchOvertimeRequests();
  }, []);

  const fetchLeaveRequests = async () => {
    const { data, error } = await supabase
      .from("leave_requests")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20);

    if (data) {
      setLocalLeaveRequests(
        data.map((lr: any) => ({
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
    setLoading(false);
  };

  const fetchOvertimeRequests = async () => {
    const { data, error } = await supabase
      .from("overtime_requests")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20);

    if (data) {
      setLocalOvertimeRequests(
        data.map((or: any) => ({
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
  };

  const handleAddLeave = async () => {
    if (!leaveDate || !leaveReason.trim()) {
      Alert.alert("Error", "Mohon lengkapi semua field!");
      return;
    }

    try {
      const { error } = await supabase.from("leave_requests").insert([
        {
          user_id: user.id,
          user_name: user.name,
          type: leaveType,
          start_date: leaveDate,
          end_date: leaveDate,
          reason: leaveReason,
          status: "pending",
        },
      ]);

      if (error) throw error;
      setLeaveReason("");
      setLeaveDate("");
      setShowLeaveForm(false);
      fetchLeaveRequests();
      Alert.alert("Berhasil", "Pengajuan berhasil dikirim!");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  const handleAddOvertime = async () => {
    if (
      !overtimeDate ||
      !overtimeStart ||
      !overtimeEnd ||
      !overtimeDesc.trim()
    ) {
      Alert.alert("Error", "Mohon lengkapi semua field!");
      return;
    }

    try {
      const { error } = await supabase.from("overtime_requests").insert([
        {
          user_id: user.id,
          user_name: user.name,
          date: overtimeDate,
          start_time: overtimeStart,
          end_time: overtimeEnd,
          description: overtimeDesc,
          status: "pending",
        },
      ]);

      if (error) throw error;
      setOvertimeDate("");
      setOvertimeStart("");
      setOvertimeEnd("");
      setOvertimeDesc("");
      setShowOvertimeForm(false);
      fetchOvertimeRequests();
      Alert.alert("Berhasil", "Lembur berhasil diajukan!");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <View className="flex-1 bg-slate-50">
      <View className="p-6">
        <Text className="text-3xl font-black text-slate-900 mb-6">
          Pengajuan
        </Text>

        <View className="flex-row bg-white p-1.5 rounded-2xl border border-slate-100 mb-8 shadow-sm">
          <TouchableOpacity
            onPress={() => setTab("leave")}
            className={`flex-1 py-3 items-center rounded-xl ${tab === "leave" ? "bg-indigo-600" : ""}`}
          >
            <Text
              className={`font-bold text-xs uppercase tracking-widest ${tab === "leave" ? "text-white" : "text-slate-400"}`}
            >
              Izin / Cuti
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTab("overtime")}
            className={`flex-1 py-3 items-center rounded-xl ${tab === "overtime" ? "bg-indigo-600" : ""}`}
          >
            <Text
              className={`font-bold text-xs uppercase tracking-widest ${tab === "overtime" ? "text-white" : "text-slate-400"}`}
            >
              Lembur
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          className="bg-indigo-100 border border-indigo-200 p-6 rounded-3xl items-center justify-center flex-row mb-8"
          onPress={() => {
            if (tab === "leave") {
              setShowLeaveForm(true);
            } else {
              setShowOvertimeForm(true);
            }
          }}
        >
          <Plus size={20} color="#4f46e5" />
          <Text className="text-indigo-600 font-black ml-2 uppercase tracking-tight">
            Buat Pengajuan Baru
          </Text>
        </TouchableOpacity>

        <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 ml-1">
          Daftar Pengajuan
        </Text>

        <ScrollView showsVerticalScrollIndicator={false} className="mb-20">
          {(tab === "leave" ? localLeaveRequests : localOvertimeRequests)
            .length > 0 ? (
            (tab === "leave" ? localLeaveRequests : localOvertimeRequests).map(
              (item, i) => (
                <View
                  key={i}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm mb-4"
                >
                  <View className="flex-row justify-between items-start mb-4">
                    <View>
                      <Text className="text-sm font-black text-slate-800 uppercase">
                        {tab === "leave"
                          ? (item as LeaveRequest).type === "sick"
                            ? "Sakit"
                            : (item as LeaveRequest).type === "leave"
                              ? "Cuti"
                              : "Izin"
                          : "Lembur"}
                      </Text>
                      <Text className="text-[10px] text-slate-400 font-bold mt-0.5">
                        {tab === "leave"
                          ? (item as LeaveRequest).startDate
                          : `${(item as OvertimeRequest).date} • ${(item as OvertimeRequest).startTime}-${(item as OvertimeRequest).endTime}`}
                      </Text>
                    </View>
                    <View
                      className={`px-3 py-1 rounded-full ${
                        item.status === "pending"
                          ? "bg-amber-50"
                          : item.status === "approved"
                            ? "bg-emerald-50"
                            : "bg-rose-50"
                      }`}
                    >
                      <Text
                        className={`text-[9px] font-black uppercase ${
                          item.status === "pending"
                            ? "text-amber-600"
                            : item.status === "approved"
                              ? "text-emerald-600"
                              : "text-rose-600"
                        }`}
                      >
                        {item.status}
                      </Text>
                    </View>
                  </View>
                  <Text
                    className="text-slate-500 text-xs leading-relaxed"
                    numberOfLines={2}
                  >
                    {tab === "leave"
                      ? (item as LeaveRequest).reason
                      : (item as OvertimeRequest).description}
                  </Text>
                </View>
              ),
            )
          ) : (
            <View className="items-center py-20 opacity-30">
              <FileText size={48} color="#64748b" strokeWidth={1} />
              <Text className="text-xs font-bold mt-4">
                Belum ada data pengajuan{" "}
                {tab === "leave" ? "izin/cuti" : "lembur"}.
              </Text>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Leave Request Modal */}
      <Modal visible={showLeaveForm} animationType="slide" transparent>
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-[40px] p-6 pb-10">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-black text-slate-900">
                Form Izin/Cuti
              </Text>
              <TouchableOpacity onPress={() => setShowLeaveForm(false)}>
                <Text className="text-slate-400 font-bold">Tutup</Text>
              </TouchableOpacity>
            </View>

            <View className="space-y-4">
              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Jenis
                </Text>
                <View className="flex-row space-x-2">
                  {(["sick", "leave", "permit"] as const).map((type) => (
                    <TouchableOpacity
                      key={type}
                      onPress={() => setLeaveType(type)}
                      className={`flex-1 py-3 rounded-xl border ${
                        leaveType === type
                          ? "bg-indigo-600 border-indigo-600"
                          : "border-slate-200"
                      }`}
                    >
                      <Text
                        className={`text-center text-xs font-bold uppercase ${
                          leaveType === type ? "text-white" : "text-slate-500"
                        }`}
                      >
                        {type === "sick"
                          ? "Sakit"
                          : type === "leave"
                            ? "Cuti"
                            : "Izin"}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>

              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Tanggal
                </Text>
                <TextInput
                  value={leaveDate}
                  onChangeText={setLeaveDate}
                  placeholder="YYYY-MM-DD"
                  className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium"
                />
              </View>

              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Alasan
                </Text>
                <TextInput
                  value={leaveReason}
                  onChangeText={setLeaveReason}
                  placeholder="Jelaskan alasan pengajuan..."
                  multiline
                  numberOfLines={4}
                  className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium h-24"
                  textAlignVertical="top"
                />
              </View>

              <TouchableOpacity
                onPress={handleAddLeave}
                className="bg-indigo-600 p-4 rounded-2xl items-center active:scale-95"
              >
                <Text className="text-white font-bold text-lg">
                  Kirim Pengajuan
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Overtime Request Modal */}
      <Modal visible={showOvertimeForm} animationType="slide" transparent>
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-[40px] p-6 pb-10">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-black text-slate-900">
                Form Lembur
              </Text>
              <TouchableOpacity onPress={() => setShowOvertimeForm(false)}>
                <Text className="text-slate-400 font-bold">Tutup</Text>
              </TouchableOpacity>
            </View>

            <View className="space-y-4">
              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Tanggal
                </Text>
                <TextInput
                  value={overtimeDate}
                  onChangeText={setOvertimeDate}
                  placeholder="YYYY-MM-DD"
                  className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium"
                />
              </View>

              <View className="flex-row space-x-4">
                <View className="flex-1">
                  <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                    Mulai
                  </Text>
                  <TextInput
                    value={overtimeStart}
                    onChangeText={setOvertimeStart}
                    placeholder="HH:MM"
                    className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium"
                  />
                </View>
                <View className="flex-1">
                  <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                    Selesai
                  </Text>
                  <TextInput
                    value={overtimeEnd}
                    onChangeText={setOvertimeEnd}
                    placeholder="HH:MM"
                    className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium"
                  />
                </View>
              </View>

              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Keterangan
                </Text>
                <TextInput
                  value={overtimeDesc}
                  onChangeText={setOvertimeDesc}
                  placeholder="Apa yang Anda kerjakan?"
                  multiline
                  numberOfLines={4}
                  className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium h-24"
                  textAlignVertical="top"
                />
              </View>

              <TouchableOpacity
                onPress={handleAddOvertime}
                className="bg-amber-500 p-4 rounded-2xl items-center active:scale-95"
              >
                <Text className="text-white font-bold text-lg">
                  Simpan & Absen Lembur
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default RequestView;
