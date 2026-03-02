import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";

export default function ProductDetailScreen({ route }: any) {
  const { product } = route.params;
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image }} style={styles.image} />
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.price}>₹ {product.price}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          dispatch(
            addToCart({
              id: product.id,
              name: product.name,
              price: product.price,
            })
          )
        }
      >
        <Text style={{ color: "#fff" }}>Add To Cart</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  image: { height: 200, borderRadius: 10 },
  title: { fontSize: 20, fontWeight: "bold", marginTop: 15 },
  price: { fontSize: 18, color: "green", marginVertical: 10 },
  button: {
    backgroundColor: "#ff6b00",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
});