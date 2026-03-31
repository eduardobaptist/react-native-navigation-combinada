import { View, Image, FlatList, StyleSheet, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { fotos } from "../data/dados";

export default function FeedComponent() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={fotos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.imagemWrapper}
            onPress={() =>
              navigation.navigate("Publicacao", {
                publicacao: item,
              })
            }
          >
            <Image
              style={styles.imagem}
              source={{
                uri: item.urlThumb,
              }}
            />
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F0F4FA" },
  imagemWrapper: {
    flex: 1,
    marginBottom: 2,
  },

  imagem: {
    width: "100%",
    aspectRatio: 1,
  },
});
