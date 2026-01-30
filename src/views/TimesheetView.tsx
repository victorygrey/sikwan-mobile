import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
} from "react-native";
import { User, Timesheet } from "../types";
import { supabase } from "../services/supabaseClient";
import {
  Plus,
  CheckCircle2,
  Clock,
  Calendar,
  AlertTriangle,
  Check,
} from "lucide-react-native";

interface TimesheetViewProps {
  user: User;
}

const TimesheetView: React.FC<TimesheetViewProps> = ({ user }) => {
  const [tsType, setTsType] = useState<"daily" | "monthly">("daily");
  const [tsTask, setTsTask] = useState("");
  const [timesheets, setTimesheets] = useState<Timesheet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTimesheets();
  }, []);

  const fetchTimesheets = async () => {
    const { data, error } = await supabase
      .from("timesheets")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20);

    if (data) {
      setTimesheets(
        data.map((ts: any) => ({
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

  const handleAddTask = async () => {
    if (!tsTask.trim()) {
      Alert.alert("Error", "Tugas tidak boleh kosong");
      return;
    }

    try {
      const { error } = await supabase.from("timesheets").insert([
        {
          user_id: user.id,
          type: tsType,
          tasks: [{ task: tsTask, completed: false }],
          date: new Date().toISOString().split("T")[0],
          status: "pending",
        },
      ]);

      if (error) throw error;
      setTsTask("");
      fetchTimesheets();
      Alert.alert("Berhasil", "Tugas berhasil ditambahkan!");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6 space-y-6">
        <View>
          <Text className="text-3xl font-black text-slate-900 mb-2">
            Timesheet
          </Text>
          <Text className="text-slate-400 font-medium pb-2">
            Kelola daftar tugas harian dan bulanan Anda
          </Text>
        </View>

        {/* Type Selector */}
        <View className="flex-row bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
          <TouchableOpacity
            onPress={() => setTsType("daily")}
            className={`flex-1 py-3 items-center rounded-xl ${tsType === "daily" ? "bg-indigo-600" : ""}`}
          >
            <Text
              className={`font-bold text-xs uppercase tracking-widest ${tsType === "daily" ? "text-white" : "text-slate-400"}`}
            >
              Harian
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setTsType("monthly")}
            className={`flex-1 py-3 items-center rounded-xl ${tsType === "monthly" ? "bg-indigo-600" : ""}`}
          >
            <Text
              className={`font-bold text-xs uppercase tracking-widest ${tsType === "monthly" ? "text-white" : "text-slate-400"}`}
            >
              Bulanan
            </Text>
          </TouchableOpacity>
        </View>

        {/* Add Task Form */}
        <View className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
          <Text className="text-sm font-black text-slate-800 uppercase pb-3">
            Tambah Tugas Baru
          </Text>
          <View className="flex-row space-x-2">
            <TextInput
              value={tsTask}
              onChangeText={setTsTask}
              placeholder="Masukkan deskripsi tugas..."
              className="flex-1 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium"
            />
            <TouchableOpacity
              onPress={handleAddTask}
              className="bg-indigo-600 p-4 rounded-2xl items-center justify-center active:scale-95"
            >
              <Plus size={20} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Task List */}
        <View>
          <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 ml-1 pt-5">
            Daftar Tugas {tsType === "daily" ? "Harian" : "Bulanan"}
          </Text>
          <View className="space-y-3">
            {timesheets.filter((t) => t.type === tsType).length > 0 ? (
              timesheets
                .filter((t) => t.type === tsType)
                .map((ts, i) => (
                  <View
                    key={i}
                    className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
                  >
                    <View className="flex-row justify-between items-start mb-3">
                      <View className="flex-row items-center">
                        <Calendar size={14} color="#94a3b8" />
                        <Text className="text-[10px] text-slate-400 font-bold ml-1">
                          {ts.date}
                        </Text>
                      </View>
                      <View
                        className={`px-3 py-1 rounded-full ${ts.status === "pending" ? "bg-amber-50" : "bg-emerald-50"}`}
                      >
                        <Text
                          className={`text-[9px] font-black uppercase ${ts.status === "pending" ? "text-amber-600" : "text-emerald-600"}`}
                        >
                          {ts.status}
                        </Text>
                      </View>
                    </View>
                    {ts.tasks.map((task, j) => (
                      <View
                        key={j}
                        className="flex-row items-center space-x-3 py-2"
                      >
                        <View className="w-4 h-4 rounded border-2 border-indigo-600" />
                        <Text className="flex-1 text-sm text-slate-700 font-medium">
                          {task.task}
                        </Text>
                      </View>
                    ))}
                  </View>
                ))
            ) : (
              <View className="items-center py-20 opacity-30">
                <Clock size={48} color="#64748b" strokeWidth={1} />
                <Text className="text-xs font-bold mt-4">
                  Belum ada tugas {tsType === "daily" ? "harian" : "bulanan"}.
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default TimesheetView;
