import { Ionicons } from "@expo/vector-icons";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import FeedScreen from "./FeedScreen";
import BuscarScreen from "./BuscarScreen";

const Tab = createBottomTabNavigator();

export default function FeedWrapper() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === "Feed") {
            iconName = focused ? "grid" : "grid-outline";
          } else if (route.name === "Buscar") {
            iconName = focused ? "search" : "search-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#FF4B33",
        tabBarInactiveTintColor: "#999",
        headerShown: true,
      })}
    >
      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{ headerShown: false }}
      />
      <Tab.Screen
        name="Buscar"
        component={BuscarScreen}
        options={{ headerShown: false }}
      />
    </Tab.Navigator>
  );
}
