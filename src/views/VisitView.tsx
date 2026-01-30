import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { User, ClientVisit } from "../types";
import { supabase } from "../services/supabaseClient";
import {
  MapPin,
  Building2,
  FileText,
  Calendar,
  Plus,
} from "lucide-react-native";

interface VisitViewProps {
  user: User;
}

const VisitView: React.FC<VisitViewProps> = ({ user }) => {
  const [clientName, setClientName] = useState("");
  const [purpose, setPurpose] = useState("");
  const [location, setLocation] = useState("");
  const [visits, setVisits] = useState<ClientVisit[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchVisits();
  }, []);

  const fetchVisits = async () => {
    const { data, error } = await supabase
      .from("client_visits")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(20);

    if (data) {
      setVisits(
        data.map((v: any) => ({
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
    setLoading(false);
  };

  const handleAdd = async () => {
    if (!clientName.trim() || !purpose.trim()) {
      Alert.alert("Error", "Mohon lengkapi nama klien dan tujuan kunjungan!");
      return;
    }

    try {
      const { error } = await supabase.from("client_visits").insert([
        {
          user_id: user.id,
          user_name: user.name,
          client_name: clientName,
          purpose: purpose,
          location: location || null,
          date: new Date().toISOString().split("T")[0],
          status: "pending",
        },
      ]);

      if (error) throw error;
      setClientName("");
      setPurpose("");
      setLocation("");
      setShowForm(false);
      fetchVisits();
      Alert.alert("Berhasil", "Data kunjungan berhasil disimpan!");
    } catch (err: any) {
      Alert.alert("Error", err.message);
    }
  };

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6 space-y-6">
        <View>
          <Text className="text-3xl font-black text-slate-900 mb-2">
            Kunjungan Klien
          </Text>
          <Text className="text-slate-400 font-medium">
            Input data kunjungan lapangan untuk divisi marketing
          </Text>
        </View>

        {/* Add Visit Button */}
        <TouchableOpacity
          className="bg-indigo-100 border border-indigo-200 p-6 rounded-3xl items-center justify-center flex-row"
          onPress={() => setShowForm(true)}
        >
          <Plus size={20} color="#4f46e5" />
          <Text className="text-indigo-600 font-black ml-2 uppercase tracking-tight">
            Tambah Kunjungan Baru
          </Text>
        </TouchableOpacity>

        {/* Visit History */}
        <View>
          <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 ml-1">
            Log Kunjungan Anda
          </Text>
          <View className="space-y-3">
            {visits.length > 0 ? (
              visits.map((visit) => (
                <View
                  key={visit.id}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
                >
                  <View className="flex-row justify-between items-start mb-4">
                    <View className="flex-1">
                      <View className="flex-row items-center mb-1">
                        <Building2 size={14} color="#1e293b" />
                        <Text className="text-sm font-black text-slate-800 uppercase ml-2">
                          {visit.clientName}
                        </Text>
                      </View>
                      <View className="flex-row items-center">
                        <Calendar size={10} color="#94a3b8" />
                        <Text className="text-[10px] text-slate-400 font-bold ml-1">
                          {visit.date}
                        </Text>
                      </View>
                      {visit.location && (
                        <View className="flex-row items-center mt-1">
                          <MapPin size={10} color="#94a3b8" />
                          <Text className="text-[10px] text-slate-400 font-medium ml-1">
                            {visit.location}
                          </Text>
                        </View>
                      )}
                    </View>
                    <View
                      className={`px-3 py-1 rounded-full ${
                        visit.status === "pending"
                          ? "bg-amber-50"
                          : visit.status === "approved"
                            ? "bg-emerald-50"
                            : "bg-rose-50"
                      }`}
                    >
                      <Text
                        className={`text-[9px] font-black uppercase ${
                          visit.status === "pending"
                            ? "text-amber-600"
                            : visit.status === "approved"
                              ? "text-emerald-600"
                              : "text-rose-600"
                        }`}
                      >
                        {visit.status}
                      </Text>
                    </View>
                  </View>
                  <Text className="text-slate-500 text-xs leading-relaxed italic">
                    "{visit.purpose}"
                  </Text>
                </View>
              ))
            ) : (
              <View className="items-center py-20 opacity-30">
                <FileText size={48} color="#64748b" strokeWidth={1} />
                <Text className="text-xs font-bold mt-4">
                  Belum ada riwayat kunjungan.
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Add Visit Modal */}
      <Modal visible={showForm} animationType="slide" transparent>
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-white rounded-t-[40px] p-6 pb-10">
            <View className="flex-row justify-between items-center mb-6">
              <Text className="text-xl font-black text-slate-900">
                Form Kunjungan
              </Text>
              <TouchableOpacity onPress={() => setShowForm(false)}>
                <Text className="text-slate-400 font-bold">Tutup</Text>
              </TouchableOpacity>
            </View>

            <View className="space-y-4">
              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Nama Klien / Instansi
                </Text>
                <TextInput
                  value={clientName}
                  onChangeText={setClientName}
                  placeholder="PT. Suka Maju"
                  className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium"
                />
              </View>

              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Lokasi (Opsional)
                </Text>
                <TextInput
                  value={location}
                  onChangeText={setLocation}
                  placeholder="Jl. Sudirman No. 12"
                  className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium"
                />
              </View>

              <View>
                <Text className="text-xs font-bold text-slate-400 uppercase mb-2">
                  Tujuan Kunjungan
                </Text>
                <TextInput
                  value={purpose}
                  onChangeText={setPurpose}
                  placeholder="Presentasi produk baru..."
                  multiline
                  numberOfLines={4}
                  className="p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium h-24"
                  textAlignVertical="top"
                />
              </View>

              <TouchableOpacity
                onPress={handleAdd}
                className="bg-indigo-600 p-4 rounded-2xl items-center active:scale-95"
              >
                <Text className="text-white font-bold text-lg">
                  Simpan Data Kunjungan
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

export default VisitView;
