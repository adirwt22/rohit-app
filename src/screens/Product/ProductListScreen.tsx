import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { products } from "../../services/products";

export default function ProductListScreen({ route }: any) {

  const { category } = route.params;

  const [activeCategory, setActiveCategory] = useState(category);
  const [search, setSearch] = useState("");

  const categories = ["Fruits", "Vegetables", "Meat", "Fish"];

  const filteredProducts = products[activeCategory].filter((item:any) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>

      {/* SEARCH */}
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="gray" />
        <TextInput
          placeholder="Search products"
          style={{ marginLeft: 10, flex: 1 }}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* CATEGORY TABS */}
      <View style={styles.tabs}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.tab,
              activeCategory === cat && styles.activeTab,
            ]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text
              style={
                activeCategory === cat
                  ? styles.activeText
                  : styles.tabText
              }
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* PRODUCTS */}
      <FlatList
        data={filteredProducts}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ padding: 15 }}
        renderItem={({ item }) => (

          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />

            <Text style={styles.title}>{item.name}</Text>

            <Text style={styles.price}>₹ {item.price}</Text>

            <TouchableOpacity style={styles.addBtn}>
              <Ionicons name="add" size={18} color="#fff" />
            </TouchableOpacity>
          </View>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  searchBox:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#fff",
    margin:15,
    padding:12,
    borderRadius:12
  },

  tabs:{
    flexDirection:"row",
    justifyContent:"space-around",
    marginBottom:10
  },

  tab:{
    paddingVertical:6,
    paddingHorizontal:12
  },

  activeTab:{
    borderBottomWidth:3,
    borderBottomColor:"#ff6b00"
  },

  tabText:{
    color:"#444"
  },

  activeText:{
    color:"#ff6b00",
    fontWeight:"bold"
  },

  card:{
    backgroundColor:"#fff",
    width:"48%",
    padding:12,
    borderRadius:15,
    marginBottom:15,
    elevation:3
  },

  image:{
    height:90,
    resizeMode:"contain"
  },

  title:{
    marginTop:8,
    fontWeight:"600"
  },

  price:{
    color:"#16a34a",
    fontWeight:"bold",
    marginTop:4
  },

  addBtn:{
    position:"absolute",
    right:10,
    bottom:10,
    backgroundColor:"#ff6b00",
    padding:6,
    borderRadius:20
  }

});