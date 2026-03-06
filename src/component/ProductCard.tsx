import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function ProductCard({ item, onPress }: any) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>${item.price}</Text>

      <TouchableOpacity style={styles.btn} onPress={onPress}>
        <Text style={{ color: "white" }}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    borderRadius: 10,
    padding: 10,
    width: 150,
    margin: 10,
    elevation: 3
  },
  image: {
    width: "100%",
    height: 80,
    resizeMode: "contain"
  },
  name: {
    fontWeight: "bold"
  },
  price: {
    color: "orange"
  },
  btn: {
    backgroundColor: "green",
    width: 25,
    height: 25,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 10,
    right: 10
  }
});