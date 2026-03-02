import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

export default function ProfileScreen() {
  const navigation: any = useNavigation();

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState("Demo User");
  const [email, setEmail] = useState("demo@email.com");

  const handleSave = () => {
    setEditMode(false);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <ScrollView contentContainerStyle={{ padding: 20 }}>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <Ionicons name="person-circle" size={90} color="#ff6b00" />

          {editMode ? (
            <>
              <TextInput
                value={name}
                onChangeText={setName}
                style={styles.input}
              />
              <TextInput
                value={email}
                onChangeText={setEmail}
                style={styles.input}
              />

              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={{ color: "#fff" }}>Save</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.email}>{email}</Text>

              <TouchableOpacity
                style={styles.editBtn}
                onPress={() => setEditMode(true)}
              >
                <Text style={{ color: "#fff" }}>Edit Profile</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* Options */}
        <View style={styles.optionCard}>
          <Option
            icon="receipt-outline"
            text="My Orders"
            onPress={() => navigation.navigate("Orders")}
          />
          <Option
            icon="location-outline"
            text="Saved Address"
            onPress={() => alert("Coming Soon")}
          />
          <Option
            icon="help-circle-outline"
            text="Help & Support"
            onPress={() => alert("Support page coming soon")}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => alert("Logged out")}
        >
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={{ color: "#fff", marginLeft: 8 }}>
            Logout
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

function Option({ icon, text, onPress }: any) {
  return (
    <TouchableOpacity style={styles.optionRow} onPress={onPress}>
      <Ionicons name={icon} size={22} color="#ff6b00" />
      <Text style={styles.optionText}>{text}</Text>
      <Ionicons
        name="chevron-forward-outline"
        size={20}
        color="gray"
        style={{ marginLeft: "auto" }}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  profileCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 18,
    alignItems: "center",
    elevation: 6,
    marginBottom: 20,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
  email: {
    color: "gray",
    marginBottom: 15,
  },
  editBtn: {
    backgroundColor: "#ff6b00",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveBtn: {
    backgroundColor: "#16a34a",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#f5f5f5",
    width: "100%",
    padding: 10,
    borderRadius: 10,
    marginTop: 10,
  },
  optionCard: {
    backgroundColor: "#fff",
    borderRadius: 18,
    paddingVertical: 10,
    elevation: 6,
    marginBottom: 20,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },
  optionText: {
    marginLeft: 15,
    fontSize: 16,
  },
  logoutBtn: {
    backgroundColor: "#e11d48",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    borderRadius: 15,
  },
});