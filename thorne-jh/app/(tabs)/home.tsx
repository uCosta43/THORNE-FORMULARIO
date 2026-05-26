import {
  FlatList,
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { Ionicons } from "@expo/vector-icons";

import { useRouter } from "expo-router";

const songs = [
  {
    id: "1",
    title: "clown",
    image: require("../../assets/images/clown.png"),
  },

  {
    id: "2",
    title: "stars collide",
    image: require("../../assets/images/starscollide.png"),
  },

  {
    id: "3",
    title: "hate",
    image: require("../../assets/images/hate.png"),
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("../../assets/images/background.png")}
      style={styles.container}
      blurRadius={28}
    >
      <LinearGradient
        colors={["rgba(20,10,5,0.9)", "#0B0B0B"]}
        style={styles.overlay}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>
            thorne
          </Text>

          <TouchableOpacity
            style={styles.settingsButton}
            onPress={() => router.push("/settings" as any)}
          >
            <Ionicons
              name="settings-outline"
              size={22}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        <Image
          source={require("../../assets/images/thorne-pfp.jpeg")}
          style={styles.artistImage}
        />

        <Text style={styles.artist}>THORNE</Text>

        <Text style={styles.subtitle}>
          emotional • indiecore • late night
        </Text>

        <Text style={styles.section}>Popular</Text>

        <FlatList
          data={songs}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{
            paddingBottom: 10,
            flexGrow: 1.5,
          }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.songCard}>
              <Image source={item.image} style={styles.songCover} />

              <View>
                <Text style={styles.songTitle}>
                  {item.title}
                </Text>

                <Text style={styles.songArtist}>
                  thorne
                </Text>
              </View>
            </TouchableOpacity>
          )}
        />
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  overlay: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  logo: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: 1,
  },

  settingsButton: {
    width: 46,
    height: 46,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
    justifyContent: "center",
    alignItems: "center",
  },

  artistImage: {
    width: "100%",
    height: 340,
    borderRadius: 30,
    marginBottom: 24,
  },

  artist: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 4,
  },

  subtitle: {
    color: "#D89A6A",
    marginTop: 8,
    marginBottom: 34,
    fontSize: 15,
  },

  section: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },

  songCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#171717",
    borderRadius: 22,
    padding: 12,
    marginBottom: 16,
  },

  songCover: {
    width: 65,
    height: 65,
    borderRadius: 16,
    marginRight: 15,
  },

  songTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  songArtist: {
    color: "#A88D7A",
    marginTop: 4,
  },
});