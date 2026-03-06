import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const categories = [
  "Fruits",
  "Vegetables",
  "Meat",
  "Fish"
];

export default function CategoriesScreen({ navigation }: any) {

  return (
    <View style={styles.container}>

      {categories.map((cat) => (
        <TouchableOpacity
          key={cat}
          style={styles.cat}
          onPress={() =>
            navigation.navigate("ProductList", { category: cat })
          }
        >
          <Text>{cat}</Text>
        </TouchableOpacity>
      ))}

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    padding:20
  },
  cat:{
    backgroundColor:"#eee",
    padding:20,
    marginBottom:10,
    borderRadius:10
  }
});