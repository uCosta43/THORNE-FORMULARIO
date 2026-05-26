import { useState } from "react";

import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { Ionicons } from "@expo/vector-icons";

import { Stack, useRouter } from "expo-router";

export default function SettingsScreen() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(false);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: false,
        }}
      />

      <ImageBackground
        source={require("../assets/images/background.png")}
        style={styles.container}
        blurRadius={28}
      >
        <LinearGradient
          colors={["rgba(20,10,5,0.92)", "#0B0B0B"]}
          style={styles.overlay}
        >
          <ScrollView
            contentContainerStyle={{
              paddingBottom: 70,
              flexGrow: 1.5,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
              >
                <Ionicons
                  name="arrow-back"
                  size={22}
                  color="#fff"
                />
              </TouchableOpacity>

              <View style={{ width: 46 }} />
            </View>

            <Image
              source={require("../assets/images/thorne-pfp.jpeg")}
              style={styles.profile}
            />

            <Text style={styles.title}>
              {isLogin ? "Nice CU again" : "Join thorne"}
            </Text>

            <Text style={styles.subtitle}>
              emotional sounds for late nights
            </Text>

            <View style={styles.switchContainer}>
              <TouchableOpacity
                style={[
                  styles.switchButton,
                  !isLogin && styles.activeSwitch,
                ]}
                onPress={() => setIsLogin(false)}
              >
                <Text
                  style={[
                    styles.switchText,
                    !isLogin && styles.activeText,
                  ]}
                >
                  Create Account
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.switchButton,
                  isLogin && styles.activeSwitch,
                ]}
                onPress={() => setIsLogin(true)}
              >
                <Text
                  style={[
                    styles.switchText,
                    isLogin && styles.activeText,
                  ]}
                >
                  Sign In
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <View>
                <Text style={styles.label}>
                  Username
                </Text>

                <TextInput
                  placeholder="your username"
                  placeholderTextColor="#666"
                  value={username}
                  onChangeText={setUsername}
                  style={styles.input}
                />

                <Text style={styles.fieldInfo}>
                  required
                </Text>
              </View>

              {!isLogin && (
                <>
                  <View>
                    <Text style={styles.label}>
                      Email
                    </Text>

                    <TextInput
                      placeholder="you@email.com"
                      placeholderTextColor="#666"
                      value={email}
                      onChangeText={setEmail}
                      keyboardType="email-address"
                      style={styles.input}
                    />

                    <Text style={styles.fieldInfo}>
                      required
                    </Text>
                  </View>

                  <View>
                    <Text style={styles.label}>
                      Phone
                    </Text>

                    <TextInput
                      placeholder="+55 11 99999-9999"
                      placeholderTextColor="#666"
                      value={phone}
                      onChangeText={setPhone}
                      keyboardType="phone-pad"
                      style={styles.input}
                    />

                    <Text style={styles.fieldInfo}>
                      optional
                    </Text>
                  </View>
                </>
              )}

              <View>
                <Text style={styles.label}>
                  Password
                </Text>

                <TextInput
                  placeholder="••••••••"
                  placeholderTextColor="#666"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  style={styles.input}
                />

                <Text style={styles.fieldInfo}>
                  required
                </Text>
              </View>

              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>
                  {isLogin ? "Sign In" : "Create Account"}
                </Text>
              </TouchableOpacity>

              <View style={styles.dividerContainer}>
                <View style={styles.divider} />

                <Text style={styles.dividerText}>
                  or continue with
                </Text>

                <View style={styles.divider} />
              </View>

              <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialButton}>
                  <Ionicons
                    name="logo-apple"
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                  <Ionicons
                    name="logo-google"
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                  <Ionicons
                    name="logo-microsoft"
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                  <Ionicons
                    name="logo-github"
                    size={22}
                    color="#fff"
                  />
                </TouchableOpacity>

                <TouchableOpacity style={styles.socialButton}>
                  <Image
                    source={require("../assets/images/spotify.png")}
                    style={styles.spotifyLogo}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </LinearGradient>
      </ImageBackground>
    </>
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
    paddingHorizontal: 24,
  },

  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },

  backButton: {
    width: 46,
    height: 46,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.08)",
    justifyContent: "center",
    alignItems: "center",
  },

  profile: {
    width: 120,
    height: 120,
    borderRadius: 999,
    alignSelf: "center",
    marginBottom: 26,
    borderWidth: 2,
    borderColor: "#D89A6A",
  },

  title: {
    color: "#fff",
    fontSize: 40,
    fontWeight: "900",
    textAlign: "center",
    letterSpacing: 1,
  },

  subtitle: {
    color: "#C49A7A",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 34,
    fontSize: 15,
  },

  switchContainer: {
    flexDirection: "row",
    backgroundColor: "#171717",
    borderRadius: 22,
    padding: 5,
    marginBottom: 34,
  },

  switchButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: "center",
  },

  activeSwitch: {
    backgroundColor: "#D89A6A",
  },

  switchText: {
    color: "#888",
    fontWeight: "700",
  },

  activeText: {
    color: "#0B0B0B",
  },

  form: {
    gap: 18,
  },

  label: {
    color: "#fff",
    marginBottom: 10,
    fontSize: 15,
    fontWeight: "600",
  },

  fieldInfo: {
    color: "#D89A6A",
    fontSize: 12,
    marginTop: 6,
  },

  input: {
    width: "100%",
    height: 60,
    backgroundColor: "rgba(25,25,25,0.95)",
    borderRadius: 22,
    paddingHorizontal: 20,
    color: "#fff",
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#242424",
  },

  button: {
    width: "100%",
    height: 62,
    backgroundColor: "#D89A6A",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },

  buttonText: {
    color: "#0B0B0B",
    fontSize: 16,
    fontWeight: "800",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 34,
    marginBottom: 24,
  },

  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "#242424",
  },

  dividerText: {
    color: "#777",
    marginHorizontal: 12,
    fontSize: 13,
  },

  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  socialButton: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#171717",
    justifyContent: "center",
    alignItems: "center",
  },

  spotifyLogo: {
    width: 24,
    height: 24,
    resizeMode: "contain",
  },

  
});