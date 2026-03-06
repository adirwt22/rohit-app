import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

/* ---------------- SCREENS ---------------- */

import HomeScreen from "../screens/Home/HomeScreen";
import CategoriesScreen from "../screens/Home/CategoriesScreen";

import ProductListScreen from "../screens/Product/ProductListScreen";
import ProductDetailScreen from "../screens/Product/ProductDetailScreen";

import CartScreen from "../screens/Cart/CartScreen";

import ProfileScreen from "../screens/Profile/ProfileScreen";
import OrdersScreen from "../screens/Profile/OrdersScreen";
import AddressScreen from "../screens/Profile/AddressScreen";

/* ---------------- NAVIGATORS ---------------- */

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/* ---------------- HOME STACK ---------------- */

function HomeStack() {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Categories"
        component={CategoriesScreen}
        options={{ title: "Categories" }}
      />

      <Stack.Screen
        name="ProductList"
        component={ProductListScreen}
        options={{ title: "Products" }}
      />

      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: "Product Detail" }}
      />

    </Stack.Navigator>
  );
}

/* ---------------- PROFILE STACK ---------------- */

function ProfileStack() {
  return (
    <Stack.Navigator>

      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Orders"
        component={OrdersScreen}
      />

      <Stack.Screen
        name="Address"
        component={AddressScreen}
      />

    </Stack.Navigator>
  );
}

/* ---------------- TAB NAVIGATOR ---------------- */

export default function AppNavigator() {

  const cartItems = useSelector((state: RootState) => state.cart.items);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#ff6b00",
        tabBarIcon: ({ color, size }) => {

          let iconName: any;

          if (route.name === "Home") iconName = "home-outline";
          if (route.name === "Cart") iconName = "cart-outline";
          if (route.name === "Profile") iconName = "person-outline";

          return (
            <Ionicons name={iconName} size={size} color={color} />
          );
        },
      })}
    >

      <Tab.Screen
        name="Home"
        component={HomeStack}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarBadge:
            cartItems.length > 0 ? cartItems.length : undefined,
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileStack}
      />

    </Tab.Navigator>
  );
}