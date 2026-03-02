import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { banners, categories, products } from "../../services/dummyData";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";
import { SafeAreaView } from "react-native-safe-area-context";
import { RootState } from "../../redux/store";
import { StatusBar } from "react-native";

const width = Dimensions.get("window").width;

export default function HomeScreen() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((item) => {
    const categoryMatch =
      selectedCategory === "All" || item.category === selectedCategory;

    const searchMatch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return categoryMatch && searchMatch;
  });

 return (
  <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
    
    {/* HEADER OUTSIDE SCROLL */}
    <View style={styles.header}>
      <Text style={styles.appTitle}>Rohit Enterprises</Text>
      <Ionicons name="notifications-outline" size={24} />
    </View>

    {/* BODY */}
    <ScrollView
      style={{ flex: 1 }}
      contentContainerStyle={{ paddingBottom: 100 }}
      showsVerticalScrollIndicator={false}
    >

      {/* Search */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="gray" />
        <TextInput
          placeholder="Search products..."
          style={{ marginLeft: 8, flex: 1 }}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Banner */}
      <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
        {banners.map((item, index) => (
          <Image key={index} source={{ uri: item }} style={styles.banner} />
        ))}
      </ScrollView>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={styles.category}
            onPress={() => setSelectedCategory(cat.name)}
          >
            <Ionicons name={cat.icon as any} size={22} color="#ff6b00" />
            <Text style={{ marginTop: 5 }}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Products */}
      <Text style={styles.sectionTitle}>Popular Products</Text>

      <FlatList
        data={filteredProducts}
        numColumns={2}
        scrollEnabled={false}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={item.image} style={styles.image} />
            <Text numberOfLines={2} style={styles.title}>
              {item.name}
            </Text>
            <Text style={styles.price}>₹ {item.price}</Text>

            <TouchableOpacity
              style={styles.addBtn}
              onPress={() =>
                dispatch(addToCart({ ...item, quantity: 1 }))
              }
            >
              <Text style={styles.addText}>ADD</Text>
            </TouchableOpacity>
          </View>
        )}
      />

    </ScrollView>

    {/* Floating Cart */}
    {cartItems.length > 0 && (
      <View style={styles.floatingCart}>
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          {cartItems.length} items added
        </Text>
      </View>
    )}

  </SafeAreaView>
);
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  header: {
  paddingTop: 70,   
  paddingHorizontal: 15,
  paddingBottom: 15,
  backgroundColor: "#fff",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  elevation: 5,
},

  appTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 15,
    padding: 12,
    borderRadius: 12,
    elevation: 3,
  },

  banner: {
    width: width - 20,
    height: 160,
    marginHorizontal: 10,
    borderRadius: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 15,
    marginTop: 10,
  },

  category: {
    backgroundColor: "#fff",
    padding: 12,
    margin: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  activeCategory: {
    borderWidth: 2,
    borderColor: "#ff6b00",
  },

  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 12,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 5,
  },

  image: {
    height: 120,
    width: "100%",
    resizeMode: "contain",
  },

  title: {
    fontWeight: "600",
    fontSize: 14,
    marginTop: 8,
  },

  price: {
    color: "#16a34a",
    fontWeight: "bold",
    marginVertical: 6,
  },

  addBtn: {
    backgroundColor: "#ff6b00",
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
  },

  addText: {
    color: "#fff",
    fontWeight: "bold",
  },

  floatingCart: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
});