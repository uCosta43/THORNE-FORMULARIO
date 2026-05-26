
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 70,
        flexGrow: 1.5,
      }}
    >
      <Image
        source={require("../../assets/images/thorne-pfp.jpeg")}
        style={styles.image}
      />

      <Text style={styles.title}>thorne</Text>

      <Text style={styles.text}>
        thorne became known for emotional aesthetics,
        atmospheric instrumentals and melancholic vocals.
      </Text>

      <Text style={styles.text}>
        His music spread mainly through TikTok edits,
        Spotify playlists and underground communities online.
      </Text>

      <Text style={styles.text}>
        The artist mixes loneliness, nostalgia and
        cinematic late night visuals into his identity.
      </Text>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>14</Text>

          <Text style={styles.statLabel}>
            tracks
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            indiecore
          </Text>

          <Text style={styles.statLabel}>
            aesthetic
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B0B",
    paddingTop: 60,
    paddingHorizontal: 22,
  },

  image: {
    width: "100%",
    height: 340,
    borderRadius: 30,
    marginBottom: 26,
  },

  title: {
    color: "#fff",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 3,
    marginBottom: 22,
  },

  text: {
    color: "#C8B4A3",
    fontSize: 16,
    lineHeight: 28,
    marginBottom: 20,
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  statCard: {
    width: "48%",
    backgroundColor: "#171717",
    borderRadius: 22,
    padding: 20,
    alignItems: "center",
  },

  statNumber: {
    color: "#D89A6A",
    fontSize: 22,
    fontWeight: "800",
  },

  statLabel: {
    color: "#777",
    marginTop: 6,
  },
});