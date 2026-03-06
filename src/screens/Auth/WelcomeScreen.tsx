import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Relax and Shop</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("SignUp")}
      >
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.outline}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.outlineText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 28, textAlign: "center", marginBottom: 40 },
  button: {
    backgroundColor: "#ff6a00",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  buttonText: { color: "white", textAlign: "center", fontWeight: "bold" },
  outline: {
    borderWidth: 1,
    borderColor: "#ff6a00",
    padding: 15,
    borderRadius: 10,
  },
  outlineText: { textAlign: "center", color: "#ff6a00" },
});