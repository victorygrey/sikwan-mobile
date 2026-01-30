import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 使用 require 来绕过 ESM 解析问题
const { createClient } = require("@supabase/supabase-js");

// Alternatif import untuk React Native
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase URL or Anon Key is missing. Please check your .env.local file in mobile directory.",
  );
}

export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "", {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});