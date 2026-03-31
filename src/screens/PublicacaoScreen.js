import { View, StyleSheet, Text, Image, Pressable } from "react-native";
import { useRoute } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

export default function PublicacaoScreen() {
  const route = useRoute();
  const { publicacao } = route.params;
  const [liked, setLiked] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {publicacao.usuario.charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={styles.user}>{publicacao.usuario}</Text>
      </View>
      <View style={styles.imagemWrapper}>
        <Image
          style={styles.imagem}
          source={{
            uri: publicacao.urlFull,
          }}
        />
      </View>
      <View style={styles.footer}>
        <Pressable onPress={() => setLiked(!liked)}>
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={24}
            color="#FF4B33"
          />
        </Pressable>
        <Text style={styles.curtidas}>{publicacao.curtidas} curtidas</Text>
        <View style={styles.legenda}>
          <Text style={styles.legendaUser}>{publicacao.usuario}</Text>
          <Text style={styles.legendaText}>{publicacao.legenda}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { margin: 10, flexDirection: "row", alignItems: "center" },
  footer: { margin: 10, flexDirection: "column", gap: 8 },
  avatar: {
    width: 20,
    height: 20,
    borderRadius: 28,
    padding: 15,
    backgroundColor: "#FF4B33",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  avatarText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "500",
  },
  user: {
    fontSize: 16,
    fontWeight: "700",
  },
  curtidas: {
    fontWeight: "700",
  },
  imagemWrapper: {
    marginBottom: 2,
  },
  imagem: {
    width: "100%",
    aspectRatio: 1,
  },
  legenda: { gap: 8, flexDirection: "row" },
  legendaUser: { fontWeight: "700" },
});
