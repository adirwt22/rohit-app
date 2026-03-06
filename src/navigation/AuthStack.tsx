import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/Auth/SplashScreen";
import WelcomeScreen from "../screens/Auth/WelcomeScreen";
import SignUpScreen from "../screens/Auth/SignUpScreen";
import PasswordScreen from "../screens/Auth/PasswordScreen";
import OtpScreen from "../screens/Auth/OtpScreen";
import LoginScreen from "../screens/Auth/LoginScreen";

import AppNavigator from "./AppNavigator";

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      
      <Stack.Screen name="Splash" component={SplashScreen} />

      <Stack.Screen name="Welcome" component={WelcomeScreen} />

      <Stack.Screen name="SignUp" component={SignUpScreen} />

      <Stack.Screen name="Password" component={PasswordScreen} />

      <Stack.Screen name="Otp" component={OtpScreen} />

      <Stack.Screen name="Login" component={LoginScreen} />

      <Stack.Screen name="MainApp" component={AppNavigator} />

    </Stack.Navigator>
  );
}