import { createNativeStackNavigator } from "@react-navigation/native-stack";
import PublicacaoScreen from "./PublicacaoScreen";
import FeedComponent from "../components/FeedComponent";

const Stack = createNativeStackNavigator();

export default function FeedScreen() {
  return (
    <Stack.Navigator initialRouteName="Feed">
      <Stack.Screen
        name="Feed"
        component={FeedComponent}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Publicacao"
        component={PublicacaoScreen}
        options={{ title: "Publicação" }}
      />
    </Stack.Navigator>
  );
}
