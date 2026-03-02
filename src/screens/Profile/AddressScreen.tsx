import React from "react";
import { View, Text } from "react-native";

export default function AddressScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Saved Address
      </Text>
      <Text style={{ marginTop: 10 }}>
        No address added.
      </Text>
    </View>
  );
}