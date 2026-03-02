import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../redux/store";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../../redux/slices/cartSlice";

export default function CartScreen() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={{ fontSize: 18 }}>Your Cart is Empty 🛒</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />

            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.price}>₹ {item.price}</Text>

              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => dispatch(decreaseQty(item.id))}
                >
                  <Text>-</Text>
                </TouchableOpacity>

                <Text style={{ marginHorizontal: 10 }}>
                  {item.quantity}
                </Text>

                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={() => dispatch(increaseQty(item.id))}
                >
                  <Text>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => dispatch(removeFromCart(item.id))}
            >
              <Text style={{ color: "red" }}>Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Sticky Checkout */}
      <View style={styles.checkoutBar}>
        <Text style={styles.totalText}>Total: ₹ {total}</Text>
        <TouchableOpacity style={styles.checkoutBtn}>
          <Text style={{ color: "#fff", fontWeight: "bold" }}>
            Proceed to Checkout
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 4,
    alignItems: "center",
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: "contain",
    marginRight: 10,
  },
  title: {
    fontWeight: "600",
  },
  price: {
    color: "#16a34a",
    marginVertical: 5,
  },
  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  qtyBtn: {
    backgroundColor: "#eee",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  checkoutBar: {
    backgroundColor: "#fff",
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ddd",
  },
  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  checkoutBtn: {
    backgroundColor: "#ff6b00",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});