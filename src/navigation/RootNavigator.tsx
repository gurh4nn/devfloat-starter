import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "./types";
import SettingsScreen from "@screens/SettingsScreen";
import DetailsScreen from "@screens/DetailsScreen";
import TabsNavigator from "./TabNavigator";

const Stack = createNativeStackNavigator<RootStackParamList>();


export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={TabsNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="Details" component={DetailsScreen} />
      <Stack.Screen name="Add" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
