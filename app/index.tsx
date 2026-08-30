import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  Animated,
  ImageBackground,
  TouchableOpacity,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const [step, setStep] = useState<"loading" | "welcome">("loading");
  const [dotCount, setDotCount] = useState<number>(1);
  const router = useRouter();

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const interval = setInterval(() => {
      setDotCount((prev) => (prev % 3) + 1);
    }, 500);

    const timer = setTimeout(() => {
      clearInterval(interval);
      setStep("welcome");

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }, 2000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  if (step === "loading") {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>{".".repeat(dotCount)}</Text>
      </View>
    );
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <ImageBackground
        source={require("./assets/images/welcome-illustration.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          <View style={styles.bottomCard}>
            <View style={styles.titleContainer}>
              <Text style={styles.brandTitle}>NOTAS</Text>
              <Text style={styles.subTitle}>CATATAN ANDA</Text>
            </View>

            <TouchableOpacity
              style={styles.getStartedButton}
              activeOpacity={0.8}
              onPress={() => router.replace("/login" as any)}
            >
              <Text style={styles.buttonText}>Get Started</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ImageBackground>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#677E61",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#677E61",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    color: "#F1DEC4",
    fontSize: 56,
    fontWeight: "bold",
    letterSpacing: 4,
  },
  backgroundImage: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  bottomCard: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    paddingHorizontal: 28,
    paddingTop: 36,
    paddingBottom: 48,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 15,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 28,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: "900",
    color: "#677E61",
    letterSpacing: 4,
    marginBottom: 6,
    // Menggunakan font bergaya vintage/stempel bawaan sistem
    fontFamily: Platform.OS === "ios" ? "Courier-Bold" : "monospace",
  },
  subTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#93A68F",
    letterSpacing: 5,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  getStartedButton: {
    backgroundColor: "#73976A",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#73976A",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});
