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
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* LOCATION */}
        <View style={styles.location}>
          <Ionicons name="location-outline" size={20} color="#ff6b00" />
          <Text style={styles.locationText}>Lungangen</Text>
        </View>

        {/* SEARCH */}
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color="gray" />
          <TextInput
            placeholder="Search"
            style={{ marginLeft: 10, flex: 1 }}
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* CATEGORIES */}
        <View style={styles.rowTitle}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryCircle,
                selectedCategory === cat.name && styles.activeCategory,
              ]}
              onPress={() => setSelectedCategory(cat.name)}
            >
              <Ionicons name={cat.icon as any} size={24} color="#ff6b00" />
              <Text style={{ marginTop: 5 }}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* POPULAR DEALS */}
        <View style={styles.rowTitle}>
          <Text style={styles.sectionTitle}>Popular Deals</Text>
          <Text style={styles.seeAll}>See All</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {products.slice(0, 4).map((item) => (
            <View key={item.id} style={styles.dealCard}>
              <Image source={item.image} style={styles.dealImage} />
              <Text numberOfLines={1}>{item.name}</Text>
              <Text style={styles.price}>₹ {item.price}</Text>
            </View>
          ))}
        </ScrollView>

        {/* PRODUCT GRID */}
        <FlatList
          data={filteredProducts}
          numColumns={2}
          scrollEnabled={false}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={{ justifyContent: "space-between" }}
          contentContainerStyle={{ padding: 15 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />

              <Text numberOfLines={2} style={styles.title}>
                {item.name}
              </Text>

              <Text style={styles.price}>₹ {item.price}</Text>

              <TouchableOpacity
                style={styles.plusBtn}
                onPress={() =>
                  dispatch(addToCart({ ...item, quantity: 1 }))
                }
              >
                <Ionicons name="add" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          )}
        />

      </ScrollView>

      {/* FLOATING CART */}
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

  location:{
    flexDirection:"row",
    alignItems:"center",
    paddingHorizontal:15,
    marginTop:10
  },

  locationText:{
    marginLeft:5,
    fontWeight:"bold",
    color:"#ff6b00"
  },

  searchBox:{
    flexDirection:"row",
    alignItems:"center",
    backgroundColor:"#fff",
    margin:15,
    padding:12,
    borderRadius:12
  },

  sectionTitle:{
    fontSize:18,
    fontWeight:"bold"
  },

  rowTitle:{
    flexDirection:"row",
    justifyContent:"space-between",
    paddingHorizontal:15,
    alignItems:"center"
  },

  seeAll:{
    color:"#ff6b00"
  },

  categoryCircle:{
    backgroundColor:"#fff",
    padding:15,
    margin:10,
    borderRadius:40,
    alignItems:"center",
    width:80
  },

  activeCategory:{
    borderWidth:2,
    borderColor:"#ff6b00"
  },

  dealCard:{
    backgroundColor:"#fff",
    padding:10,
    margin:10,
    borderRadius:15,
    width:140
  },

  dealImage:{
    height:80,
    resizeMode:"contain"
  },

  card:{
    backgroundColor:"#fff",
    width:"48%",
    padding:12,
    borderRadius:16,
    marginBottom:15,
    elevation:4
  },

  image:{
    height:100,
    width:"100%",
    resizeMode:"contain"
  },

  title:{
    fontWeight:"600",
    fontSize:14,
    marginTop:8
  },

  price:{
    color:"#ff6b00",
    fontWeight:"bold",
    marginVertical:6
  },

  plusBtn:{
    position:"absolute",
    right:10,
    bottom:10,
    backgroundColor:"#16a34a",
    padding:6,
    borderRadius:20
  },

  floatingCart:{
    position:"absolute",
    bottom:20,
    left:20,
    right:20,
    backgroundColor:"#16a34a",
    padding:15,
    borderRadius:12,
    alignItems:"center"
  }
});