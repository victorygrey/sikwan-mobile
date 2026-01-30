import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Modal,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as Location from "expo-location";
import { User, AttendanceRecord } from "../types";
import { verifyFaceSimulated } from "../services/geminiService";
import { supabase } from "../services/supabaseClient";
import {
  Camera,
  MapPin,
  CheckCircle2,
  Info,
  X,
  Clock,
} from "lucide-react-native";

interface AttendanceViewProps {
  user: User;
  attendance: AttendanceRecord[];
  onAddRecord: (record: AttendanceRecord) => void;
}

const AttendanceView: React.FC<AttendanceViewProps> = ({
  user,
  attendance,
  onAddRecord,
}) => {
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null,
  );
  const [todayRecord, setTodayRecord] = useState<AttendanceRecord | null>(null);
  const [localAttendance, setLocalAttendance] = useState<AttendanceRecord[]>(
    [],
  );
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    fetchTodayStatus();
    loadAttendanceHistory();
    // Get location
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        let loc = await Location.getCurrentPositionAsync({});
        setLocation(loc);
      }
    })();
  }, []);

  const fetchTodayStatus = async () => {
    const today = new Date().toISOString().split("T")[0];
    const { data, error } = await supabase
      .from("attendance")
      .select("*")
      .eq("user_id", user.id)
      .eq("date", today)
      .single();

    if (data) {
      setTodayRecord({
        id: data.id,
        userId: data.user_id,
        date: data.date,
        checkIn: data.check_in,
        checkOut: data.check_out,
        location: { lat: data.latitude, lng: data.longitude },
        status: data.status,
      });
    }
    setFetching(false);
  };

  const loadAttendanceHistory = async () => {
    const { data, error } = await supabase
      .from("attendance")
      .select("*")
      .eq("user_id", user.id)
      .order("date", { ascending: false })
      .limit(10);

    if (data) {
      setLocalAttendance(
        data.map((d: any) => ({
          id: d.id,
          userId: d.user_id,
          date: d.date,
          checkIn: d.check_in,
          checkOut: d.check_out,
          location: { lat: d.latitude, lng: d.longitude },
          status: d.status,
        })),
      );
    }
  };

  const handleCapture = async () => {
    if (!cameraRef.current) {
      Alert.alert("Error", "Kamera tidak dapat diakses");
      return;
    }

    setLoading(true);
    try {
      // Mengambil foto dari kamera
      const photo = await cameraRef.current.takePictureAsync({
        base64: true,
        quality: 0.5,
      });

      if (!photo || !photo.base64) {
        throw new Error("Gagal mengambil gambar");
      }

      // Verifikasi wajah
      const result = await verifyFaceSimulated(photo.base64);

      if (result.verified) {
        const now = new Date();
        // Format waktu dengan benar untuk database
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const dateStr = now.toISOString().split("T")[0];

        if (!todayRecord?.checkIn) {
          // Check-in
          const { data, error } = await supabase
            .from("attendance")
            .insert([
              {
                user_id: user.id,
                date: dateStr,
                check_in: timeStr,
                latitude: location?.coords.latitude,
                longitude: location?.coords.longitude,
                status: "present",
              },
            ])
            .select()
            .single();

          if (error) throw error;
          Alert.alert("Berhasil", "Absensi masuk telah dicatat.");
        } else if (!todayRecord.checkOut) {
          // Check-out
          const { error } = await supabase
            .from("attendance")
            .update({ check_out: timeStr })
            .eq("id", todayRecord.id);

          if (error) throw error;
          Alert.alert("Berhasil", "Absensi pulang telah dicatat.");
        } else {
          Alert.alert("Info", "Anda sudah absen hari ini");
        }

        fetchTodayStatus();
        loadAttendanceHistory();
        setShowCamera(false);
      } else {
        Alert.alert("Gagal", "Wajah tidak dikenali. Silakan coba lagi.");
      }
    } catch (err: any) {
      console.error("Error saat absensi:", err);
      Alert.alert(
        "Error",
        err.message || "Terjadi kesalahan saat proses absensi.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6 space-y-8">
        <View className="bg-white rounded-4xl p-8 shadow-xl items-center border border-slate-100">
          <View className="w-24 h-24 bg-indigo-50 rounded-full items-center justify-center mb-4">
            <Camera size={40} color="#4f46e5" />
          </View>
          <Text className="text-2xl font-black text-slate-900">
            Absensi Harian
          </Text>
          <Text className="text-slate-400 font-medium text-center mt-2 px-10">
            Pastikan wajah Anda terlihat jelas untuk verifikasi AI.
          </Text>

          <TouchableOpacity
            disabled={!!(todayRecord?.checkIn && todayRecord?.checkOut)}
            onPress={() => setShowCamera(true)}
            className={`w-full p-5 rounded-2xl items-center mt-8 shadow-md active:scale-95 ${
              todayRecord?.checkIn && todayRecord?.checkOut
                ? "bg-slate-200"
                : "bg-indigo-600"
            }`}
          >
            <Text className="text-white font-bold text-lg">
              {!todayRecord
                ? "Absen Masuk"
                : todayRecord.checkOut
                  ? "Sudah Absen Hari Ini"
                  : "Absen Pulang"}
            </Text>
          </TouchableOpacity>
        </View>

        <View>
          <Text className="text-sm font-black text-slate-800 uppercase tracking-tighter mb-4 ml-1 pt-5">
            Riwayat Kehadiran
          </Text>
          <View className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            {localAttendance.length > 0 ? (
              localAttendance.map((record, i) => (
                <View
                  key={i}
                  className={`flex-row items-center justify-between py-4 ${i !== 0 ? "border-t border-slate-50" : ""}`}
                >
                  <View>
                    <Text className="font-bold text-slate-800">
                      {record.date}
                    </Text>
                    <View className="flex-row items-center mt-1">
                      <MapPin size={10} color="#94a3b8" />
                      <Text className="text-[10px] text-slate-400 font-medium ml-1">
                        Terdeteksi via GPS
                      </Text>
                    </View>
                  </View>
                  <View className="items-end">
                    <Text className="text-lg font-black text-indigo-600">
                      {record.checkIn}{" "}
                      {record.checkOut ? `- ${record.checkOut}` : ""}
                    </Text>
                    <View className="flex-row items-center">
                      <CheckCircle2 size={10} color="#10b981" />
                      <Text
                        className={`text-[9px] font-black ml-1 uppercase ${record.status === "present" ? "text-emerald-500" : "text-rose-500"}`}
                      >
                        {record.status}
                      </Text>
                    </View>
                  </View>
                </View>
              ))
            ) : (
              <View className="items-center py-10 opacity-30">
                <Info size={40} color="#64748b" strokeWidth={1} />
                <Text className="text-xs font-bold mt-2">
                  Belum ada riwayat.
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Modal Kamera Full Screen */}
      <Modal visible={showCamera} animationType="slide" transparent={false}>
        <View style={styles.container}>
          {permission?.granted ? (
            <CameraView
              style={StyleSheet.absoluteFill}
              facing="front"
              ref={cameraRef}
            >
              {/* Overlay Kontrol */}
              <View style={styles.overlay}>
                <TouchableOpacity
                  onPress={() => setShowCamera(false)}
                  className="absolute top-12 right-6 w-10 h-10 bg-black/40 rounded-full items-center justify-center"
                >
                  <X size={20} color="white" />
                </TouchableOpacity>

                <View className="mb-20 items-center">
                  <Text className="text-white font-bold mb-4 bg-black/40 px-4 py-1 rounded-full text-xs">
                    Posisikan wajah di dalam area
                  </Text>
                  <TouchableOpacity
                    disabled={loading}
                    onPress={handleCapture}
                    className="w-24 h-24 bg-white/20 rounded-full items-center justify-center border-8 border-white/30"
                  >
                    <View className="w-16 h-16 bg-white rounded-full items-center justify-center">
                      {loading && (
                        <ActivityIndicator color="#4f46e5" size="large" />
                      )}
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </CameraView>
          ) : (
            <View className="flex-1 bg-slate-900 items-center justify-center p-10">
              <Text className="text-white text-center mb-6 font-bold text-lg">
                Izin Kamera Diperlukan
              </Text>
              <TouchableOpacity
                onPress={requestPermission}
                className="bg-indigo-600 px-10 py-4 rounded-3xl"
              >
                <Text className="text-white font-bold">Beri Izin</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setShowCamera(false)}
                className="mt-8"
              >
                <Text className="text-slate-400 font-bold">Batalkan</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 40,
    alignItems: "center",
    backgroundColor: "transparent",
  },
});

export default AttendanceView;
