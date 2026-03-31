import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BuscarScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={50} color="#898989" />
      <Text style={styles.titulo}>Buscar</Text>
      <Text style={styles.info}>Em breve, buscar usuários e publicações</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    gap: 10
  },
  titulo: {
    fontWeight: "800",
    fontSize: 20,
  },
});
