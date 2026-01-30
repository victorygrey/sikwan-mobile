
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Image } from 'react-native';

interface LoginViewProps {
  onLogin: (email: string, password?: string) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 justify-center p-6"
      >
        <View className="bg-white rounded-4xl p-8 shadow-xl border border-slate-100">
          <View className="items-center mb-8">
            <View className="w-20 h-20 bg-indigo-600 rounded-3xl items-center justify-center shadow-lg mb-4">
              <Text className="text-white text-4xl font-black">S</Text>
            </View>
            <Text className="text-3xl font-extrabold text-slate-900">SIKWAN</Text>
            <Text className="text-slate-400 font-semibold mt-1">Sistem Informasi Karyawan</Text>
          </View>

          <View className="space-y-4">
            <View>
              <Text className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Email Perusahaan</Text>
              <TextInput 
                value={email}
                onChangeText={setEmail}
                placeholder="email@company.com"
                className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-slate-900 font-semibold"
                autoCapitalize="none"
              />
            </View>
            <View>
              <Text className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Password</Text>
              <TextInput 
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                secureTextEntry
                className="bg-slate-50 border border-slate-100 p-4 rounded-2xl text-slate-900 font-semibold"
              />
            </View>

            <TouchableOpacity 
              onPress={() => onLogin(email, password)}
              className="bg-indigo-600 p-4 rounded-2xl items-center shadow-md active:scale-95"
            >
              <Text className="text-white font-bold text-lg">Masuk Sekarang</Text>
            </TouchableOpacity>

            <View className="mt-4 p-4 bg-amber-50 rounded-2xl border border-amber-100">
              <Text className="text-[11px] text-amber-700 font-medium leading-relaxed">
                Hint: Gunakan <Text className="font-bold">admin@company.com</Text> untuk fitur Administrator atau <Text className="font-bold">budi@company.com</Text> untuk Staff.
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LoginView;
