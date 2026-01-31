import "react-native-url-polyfill/auto";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 使用 require 来绕过 ESM 解析问题
const { createClient } = require("@supabase/supabase-js");

// Alternatif import untuk React Native
const supabaseUrl =
  process.env.EXPO_PUBLIC_SUPABASE_URL ||
  "https://your-project-url.supabase.co";
const supabaseAnonKey =
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || "your-anon-key";

if (
  !process.env.EXPO_PUBLIC_SUPABASE_URL ||
  !process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
) {
  console.warn(
    "Supabase URL or Anon Key is missing. The app will likely fail to authenticate. Please check your .env file or EAS secrets.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
