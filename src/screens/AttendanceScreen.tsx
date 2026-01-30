import React from "react";
import { View, Text, StyleSheet } from "react-native";

const AttendanceScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Attendance Screen Under Construction</Text>
      <Text style={styles.subtext}>Please use the main Attendance view.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#334155",
  },
  subtext: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 8,
  },
});

export default AttendanceScreen;
