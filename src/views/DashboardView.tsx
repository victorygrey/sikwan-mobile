import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { User, AttendanceRecord } from '../types';
import MetricCard from '../components/MetricCard';
import { Clock, Calendar, Briefcase, MessageSquare, Plus, ChevronRight, CheckCircle2 } from 'lucide-react-native';

interface DashboardViewProps {
  user: User;
  attendance: AttendanceRecord[];
  setActiveTab: (tab: string) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({ user, attendance, setActiveTab }) => {
  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const checkIn = attendance.find(a => a.userId === user.id)?.checkIn || '--:--';

  // Fungsi komponen untuk menu cepat
  const QuickMenu = ({ id, name, icon, color, textColor }: any) => (
    <TouchableOpacity 
      onPress={() => setActiveTab(id)}
      className="flex-1 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm items-center justify-center mx-1 mb-2"
    >
      <View className={`w-12 h-12 ${color} rounded-2xl items-center justify-center mb-2`}>
        {icon}
      </View>
      <Text className={`text-[10px] font-bold ${textColor} uppercase tracking-tighter`}>{name}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView className="flex-1 bg-slate-50" showsVerticalScrollIndicator={false}>
      <View className="p-5 space-y-6">
        {/* Header */}
        <View className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
          <Text className="text-xs text-slate-400 font-bold uppercase tracking-wider">{today}</Text>
          <Text className="text-2xl font-black text-slate-900 mt-1">Halo, {user.name.split(' ')[0]} 👋</Text>
          <Text className="text-slate-500 mt-1">Selamat datang kembali di aplikasi SIKWAN</Text>
        </View>

        {/* Stats Grid */}
        <View className="flex-row flex-wrap bg-white rounded-3xl p-4 shadow-sm border border-slate-100">
          <View className="w-[50%] p-1">
            <MetricCard 
              title="Absen Masuk" 
              value={checkIn} 
              color="bg-indigo-600" 
              icon={<Clock size={20} color="white" />} 
            />
          </View>
          <View className="w-[50%] p-1">
            <MetricCard 
              title="Sisa Cuti" 
              value="12 Hari" 
              color="bg-emerald-500" 
              icon={<Calendar size={20} color="white" />} 
            />
          </View>
          <View className="w-[50%] p-1">
            <MetricCard 
              title="Jam Kerja" 
              value="168 Jam" 
              color="bg-amber-500" 
              icon={<Briefcase size={20} color="white" />} 
            />
          </View>
          <View className="w-[50%] p-1">
            <MetricCard 
              title="Pesan HRD" 
              value="3 Baru" 
              color="bg-rose-500" 
              icon={<MessageSquare size={20} color="white" />} 
            />
          </View>
        </View>

        {/* Quick Menu */}
        <View className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
          <Text className="text-base font-black text-slate-800 uppercase tracking-tight mb-3 ml-1">Menu Utama</Text>
          <View className="flex-row flex-wrap">
            <QuickMenu id="attendance" name="Absensi" icon={<Clock size={20} color="#2563eb" />} color="bg-blue-50" textColor="text-blue-600" />
            <QuickMenu id="requests" name="Izin/Cuti" icon={<Calendar size={20} color="#e11d48" />} color="bg-rose-50" textColor="text-rose-600" />
            <QuickMenu id="timesheet" name="Timesheet" icon={<CheckCircle2 size={20} color="#059669" />} color="bg-emerald-50" textColor="text-emerald-600" />
            <QuickMenu id="visits" name="Visit" icon={<Plus size={20} color="#7e22ce" />} color="bg-violet-50" textColor="text-violet-600" />
          </View>
        </View>

        {/* Info Banner */}
        {/* <View className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-3xl p-6 overflow-hidden shadow-lg">
          <View className="relative z-10 space-y-2">
            <Text className="text-[10px] font-bold text-white/80 uppercase tracking-widest">Pengumuman Perusahaan</Text>
            <Text className="text-lg font-bold text-white leading-tight">Penerimaan Karyawan Baru Divisi IT telah dibuka.</Text>
            <TouchableOpacity className="mt-3 bg-white/20 px-5 py-2.5 rounded-xl w-1/2 items-center">
              <Text className="text-white font-bold text-xs uppercase">Lihat Detail</Text>
            </TouchableOpacity>
          </View>
          <View className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/10 rounded-full" />
          <View className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full" />
        </View> */}

        {/* Recent Activity */}
        <View className="mb-8 p-5">
          <View className="flex-row justify-between items-center mb-3 mx-1">
            <Text className="text-base font-black text-slate-800 uppercase tracking-tight">Aktivitas Terakhir</Text>
            <TouchableOpacity><Text className="text-xs text-indigo-600 font-bold">Lihat Semua</Text></TouchableOpacity>
          </View>
          <View className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
            {attendance.length > 0 ? (
               attendance.slice(0, 3).map((item, i) => (
                <View key={i} className={`flex-row items-center justify-between py-3 ${i !== 0 ? 'border-t border-slate-100 mt-3 pt-3' : ''}`}>
                  <View className="flex-row items-center space-x-3">
                    <View className="w-11 h-11 rounded-xl bg-emerald-100 items-center justify-center">
                      <CheckCircle2 size={20} color="#059669" />
                    </View>
                    <View>
                      <Text className="text-base font-medium text-slate-800">Absensi Berhasil</Text>
                      <Text className="text-xs text-slate-500 font-medium uppercase">{item.date}</Text>
                    </View>
                  </View>
                  <View className="items-end">
                    <Text className="text-base font-black text-slate-700">{item.checkIn}</Text>
                    <Text className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded">ON TIME</Text>
                  </View>
                </View>
              ))
            ) : (
              <View className="items-center py-8 opacity-60">
                <Clock size={40} color="#94a3b8" strokeWidth={1} />
                <Text className="text-sm font-bold text-slate-500 mt-2">Belum ada aktivitas hari ini</Text>
                <Text className="text-xs text-slate-400 mt-1 text-center">Silakan lakukan absensi pertama Anda</Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default DashboardView;