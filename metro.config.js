// Metro configuration for Expo
// For compatibility with Windows and React Native, use CommonJS format

const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Add source extensions to ensure proper handling of TypeScript and CSS files
config.resolver.sourceExts = [
  "ts",
  "tsx",
  "js",
  "jsx",
  "json",
  "wasm",
  "css",
  "cjs",
  "mjs",
];

// Ensure correct resolution of modules in node_modules
config.resolver.extraNodeModules = {
  "@supabase/supabase-js": require.resolve("@supabase/supabase-js"),
};

// Disable symlinks to avoid potential issues
config.resolver.unstable_enableSymlinks = false;

// Add asset extensions
config.resolver.assetExts.push("ttf", "otf");

const { withNativeWind } = require("nativewind/metro");

module.exports = withNativeWind(config, { input: "./global.css" });
