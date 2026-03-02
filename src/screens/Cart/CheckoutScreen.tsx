import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

export default function CheckoutScreen() {
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold" }}>
        Checkout Summary
      </Text>

      <Text style={{ marginVertical: 10 }}>
        Total Amount: ₹ {total}
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: "green",
          padding: 12,
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#fff" }}>Proceed to Pay (Razorpay)</Text>
      </TouchableOpacity>
    </View>
  );
}