import "react-native-gesture-handler";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigationContainer } from "@react-navigation/native";

import FeedWrapper from "./src/screens/FeedWrapper";

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={() => ({
          headerStyle: { backgroundColor: "#000" },
          headerTintColor: "#fff",
        })}
      >
        <Drawer.Screen name="Feed" component={FeedWrapper} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
