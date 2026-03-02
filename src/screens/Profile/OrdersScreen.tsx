import React from "react";
import { View, Text } from "react-native";

export default function OrdersScreen() {
  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        My Orders
      </Text>
      <Text style={{ marginTop: 10 }}>
        No orders yet.
      </Text>
    </View>
  );
}