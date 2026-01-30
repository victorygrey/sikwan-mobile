
import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { User } from '../types';
import { User as UserIcon, Mail, Building2, IdCard, LogOut, ChevronRight, Settings, ShieldCheck } from 'lucide-react-native';

interface ProfileViewProps {
  user: User;
  onLogout: () => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ user, onLogout }) => {
  const MenuLink = ({ icon, label, sublabel, color, onPress }: any) => (
    <TouchableOpacity 
      onPress={onPress}
      className="flex-row items-center justify-between py-5 border-b border-slate-50"
    >
      <View className="flex-row items-center">
        <View className={`w-12 h-12 ${color} rounded-2xl items-center justify-center mr-4`}>
          {icon}
        </View>
        <View>
          <Text className="text-sm font-bold text-slate-800">{label}</Text>
          {sublabel && <Text className="text-[10px] text-slate-400 font-medium">{sublabel}</Text>}
        </View>
      </View>
      <ChevronRight size={18} color="#94a3b8" />
    </TouchableOpacity>
  );

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6">
        {/* Profile Card */}
        <View className="bg-indigo-600 rounded-4xl p-8 items-center shadow-xl mb-8 relative overflow-hidden">
          <View className="w-28 h-28 rounded-full border-4 border-white/20 p-1 mb-4">
             <Image 
                source={{ uri: user.photoUrl }} 
                className="w-full h-full rounded-full"
                resizeMode="cover"
              />
          </View>
          <Text className="text-2xl font-black text-white">{user.name}</Text>
          <Text className="text-indigo-200 font-bold uppercase tracking-widest text-xs mt-1">{user.role}</Text>
          
          <View className="absolute -left-10 -top-10 w-32 h-32 bg-white/10 rounded-full" />
        </View>

        {/* Info & Settings */}
        <View className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex-col mb-6">
          <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Detail Karyawan</Text>
          
          <View className="flex-row items-center py-4 border-b border-slate-50">
            <IdCard size={18} color="#64748b" />
            <View className="ml-4">
              <Text className="text-[10px] text-slate-400 font-bold uppercase">ID Karyawan</Text>
              <Text className="text-sm font-bold text-slate-800">{user.employeeId}</Text>
            </View>
          </View>

          <View className="flex-row items-center py-4 border-b border-slate-50">
            <Building2 size={18} color="#64748b" />
            <View className="ml-4">
              <Text className="text-[10px] text-slate-400 font-bold uppercase">Divisi</Text>
              <Text className="text-sm font-bold text-slate-800">{user.division}</Text>
            </View>
          </View>

          <View className="flex-row items-center py-4">
            <Mail size={18} color="#64748b" />
            <View className="ml-4">
              <Text className="text-[10px] text-slate-400 font-bold uppercase">Email</Text>
              <Text className="text-sm font-bold text-slate-800">{user.email}</Text>
            </View>
          </View>
        </View>

        <View className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-10">
          <Text className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Pengaturan & Keamanan</Text>
          
          <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-slate-50">
             <View className="flex-row items-center">
                <ShieldCheck size={18} color="#64748b" />
                <Text className="ml-4 text-sm font-bold text-slate-800">Ubah Password</Text>
             </View>
             <ChevronRight size={18} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-slate-50">
             <View className="flex-row items-center">
                <Settings size={18} color="#64748b" />
                <Text className="ml-4 text-sm font-bold text-slate-800">Preferensi Aplikasi</Text>
             </View>
             <ChevronRight size={18} color="#94a3b8" />
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={onLogout}
            className="flex-row items-center justify-between py-6 mt-2"
          >
             <View className="flex-row items-center">
                <LogOut size={18} color="#f43f5e" />
                <Text className="ml-4 text-sm font-black text-rose-500">Keluar Sistem</Text>
             </View>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfileView;
