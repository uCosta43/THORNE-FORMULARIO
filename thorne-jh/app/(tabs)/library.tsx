
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const musics = [
  {
    id: "1",
    title: "cinnamon roll",
    image: require("../../assets/images/cinnamonroll.png"),
  },

  {
    id: "2",
    title: "actress",
    image: require("../../assets/images/actress.png"),
  },

  {
    id: "3",
    title: "poptart",
    image: require("../../assets/images/poptart.png"),
  },

  {
    id: "4",
    title: "hate",
    image: require("../../assets/images/hate.png"),
  },

  {
    id: "5",
    title: "price",
    image: require("../../assets/images/price.png"),
  },

  {
    id: "6",
    title: "silence",
    image: require("../../assets/images/ascent.png"),
  },

  {
    id: "7",
    title: "a little",
    image: require("../../assets/images/ascent.png"),
  },

  {
    id: "8",
    title: "clown",
    image: require("../../assets/images/clown.png"),
  },

  {
    id: "9",
    title: "it's different",
    image: require("../../assets/images/goddess.png"),
  },

  {
    id: "10",
    title: "golden retriever",
    image: require("../../assets/images/goddess.png"),
  },

  {
    id: "11",
    title: "goddess",
    image: require("../../assets/images/goddess.png"),
  },

  {
    id: "12",
    title: "something i missed",
    image: require("../../assets/images/somethingimissed.png"),
  },

  {
    id: "13",
    title: "dont let go",
    image: require("../../assets/images/dontletgo.png"),
  },

  {
    id: "14",
    title: "stars collide",
    image: require("../../assets/images/starscollide.png"),
  },
];

export default function LibraryScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Library</Text>

      <FlatList
        data={musics}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={{
          justifyContent: "space-between",
        }}
        contentContainerStyle={{
          paddingBottom: 70,
          flexGrow: 1.5,
        }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>
            <Image source={item.image} style={styles.image} />

            <Text style={styles.musicTitle}>
              {item.title}
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B0B",
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  title: {
    color: "#fff",
    fontSize: 38,
    fontWeight: "900",
    marginBottom: 28,
  },

  card: {
    width: "48%",
    backgroundColor: "#171717",
    borderRadius: 22,
    padding: 10,
    marginBottom: 18,
  },

  image: {
    width: "100%",
    height: 180,
    borderRadius: 16,
  },

  musicTitle: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 12,
  },
});