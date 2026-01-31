const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Ensure correct resolution of modules in node_modules if needed
config.resolver.extraNodeModules = {
  "@supabase/supabase-js": require.resolve("@supabase/supabase-js"),
};

// Add custom asset extensions if they are not already included
config.resolver.assetExts.push("ttf", "otf");

module.exports = withNativeWind(config, { input: "./global.css" });
