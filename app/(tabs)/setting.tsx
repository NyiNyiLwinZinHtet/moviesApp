import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useTheme } from "@/contexts/ThemeContext";

export default function SettingsComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <View className={theme === "dark" ? "flex-1 bg-black p-5" : "flex-1 bg-white p-5"}>
      <Text className={theme === "dark" ? "text-white text-lg mb-4" : "text-black text-lg mb-4"}>
        Settings
      </Text>

      <TouchableOpacity
        onPress={toggleTheme}
        className="p-4 rounded-xl bg-gray-300"
      >
        <Text>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </Text>
      </TouchableOpacity>
    </View>
  );
}
