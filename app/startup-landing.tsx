import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  StatusBar,
  SafeAreaView,
} from "react-native";
// LinearGradient removed for compatibility
import { GradientBlob } from "../components/GradientBlob";
import { GradientButton } from "../components/GradientButton";
import { router } from "expo-router";

const { width, height } = Dimensions.get("window");

/**
 * Startup Landing Screen
 * Features:
 * - Floating gradient hot air balloon illustration
 * - Dark gradient background (deep navy to purple)
 * - Large colorful background blobs
 * - Bold headline text with shadows
 * - CTA button at bottom
 */
export default function StartupLandingScreen() {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Background - Darker */}
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "#0a0a1a" }]} />

      {/* Floating Background Blobs */}
      <GradientBlob
        size={300}
        colors={["#B19CD9", "#8B7FC7"]}
        style={{ top: -80, right: -100 }}
        blur
      />
      <GradientBlob
        size={280}
        colors={["#64B5F6", "#42A5F5"]}
        style={{ top: 150, left: -100 }}
        blur
      />
      <GradientBlob
        size={260}
        colors={["#A8E6CF", "#56C596"]}
        style={{ bottom: -80, right: -60 }}
        blur
      />

      <SafeAreaView style={styles.content}>
        {/* Central Illustration Area */}
        <View style={styles.illustrationContainer}>
          {/* Hot Air Balloon made with gradient blobs */}
          <View style={styles.balloonContainer}>
            {/* Main balloon sphere */}
            <View
              style={[styles.balloonMain, { backgroundColor: "#FF6B9D" }]}
            />

            {/* Balloon highlight */}
            <View style={styles.balloonHighlight} />

            {/* Balloon basket */}
            <View style={[styles.basket, { backgroundColor: "#FFA500" }]} />

            {/* Balloon strings */}
            <View style={styles.string1} />
            <View style={styles.string2} />
            <View style={styles.string3} />
          </View>

          {/* Decorative clouds */}
          <View style={[styles.cloud, styles.cloud1]} />
          <View style={[styles.cloud, styles.cloud2]} />
        </View>

        {/* Text Content */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>YOUR BUSINESS</Text>
          <Text style={styles.subtitle}>STARTS HERE</Text>
          <View style={styles.underline} />
        </View>

        {/* CTA Button */}
        <View style={styles.buttonContainer}>
          <GradientButton
            title="let's go!"
            onPress={() => router.push("/business-info")}
            colors={["#FF6B9D", "#FFA500"]}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a1a",
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingVertical: 60,
  },
  illustrationContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -40,
  },
  balloonContainer: {
    width: 200,
    height: 240,
    alignItems: "center",
  },
  balloonMain: {
    width: 160,
    height: 160,
    borderRadius: 80,
    shadowColor: "#FF6B9D",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 24,
    elevation: 12,
  },
  balloonHighlight: {
    position: "absolute",
    top: 30,
    left: 50,
    width: 40,
    height: 50,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
  },
  basket: {
    width: 60,
    height: 40,
    borderRadius: 8,
    marginTop: 20,
    shadowColor: "#FFA500",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  string1: {
    position: "absolute",
    bottom: 0,
    left: 70,
    width: 2,
    height: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    transform: [{ rotate: "-15deg" }],
  },
  string2: {
    position: "absolute",
    bottom: 0,
    left: 100,
    width: 2,
    height: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
  string3: {
    position: "absolute",
    bottom: 0,
    right: 70,
    width: 2,
    height: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    transform: [{ rotate: "15deg" }],
  },
  cloud: {
    position: "absolute",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 30,
  },
  cloud1: {
    width: 80,
    height: 30,
    bottom: 80,
    left: 40,
  },
  cloud2: {
    width: 100,
    height: 35,
    bottom: 100,
    right: 30,
  },
  textContainer: {
    alignItems: "center",
    paddingHorizontal: 40,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 2,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  subtitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 2,
    marginTop: 4,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 8,
  },
  underline: {
    width: 60,
    height: 3,
    backgroundColor: "#FF6B9D",
    marginTop: 12,
    borderRadius: 2,
  },
  buttonContainer: {
    alignItems: "center",
    paddingBottom: 20,
  },
});
