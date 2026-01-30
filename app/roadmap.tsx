import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
// LinearGradient removed for compatibility
import { GradientBlob } from "../components/GradientBlob";
import { GlassCard } from "../components/GlassCard";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

/**
 * Roadmap Screen
 * Features:
 * - Vertical timeline with step numbers
 * - Each step inside a glass card
 * - Colorful gradient markers per step
 * - Connecting lines between steps
 */
export default function RoadmapScreen() {
  const steps = [
    {
      number: 1,
      title: "NEXT TITLE GOES HERE",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      colors: ["#64B5F6", "#42A5F5"],
    },
    {
      number: 2,
      title: "SECOND TITLE GOES HERE",
      description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna.",
      colors: ["#A8E6CF", "#56C596"],
    },
    {
      number: 3,
      title: "CLICK ON NUMBER TO OPEN FILE",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
      colors: ["#FF6B9D", "#C44569"],
    },
    {
      number: 4,
      title: "STEP 04",
      description: "Duis aute irure dolor in reprehenderit in voluptate velit.",
      colors: ["#FFD93D", "#FF9A3D"],
    },
  ];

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
        style={{ top: 250, left: -100 }}
        blur
      />
      <GradientBlob
        size={260}
        colors={["#A8E6CF", "#56C596"]}
        style={{ bottom: 100, right: -80 }}
        blur
      />
      <GradientBlob
        size={240}
        colors={["#FFD93D", "#FF9A3D"]}
        style={{ bottom: -80, right: -60 }}
        blur
      />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>YOUR ROADMAP</Text>
          <TouchableOpacity>
            <Ionicons name="ellipsis-vertical" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Timeline */}
          <View style={styles.timeline}>
            {steps.map((step, index) => (
              <View key={step.number} style={styles.stepContainer}>
                {/* Step Number Circle */}
                <View style={styles.stepNumberContainer}>
                  <TouchableOpacity>
                    <View
                      style={[
                        styles.stepNumber,
                        { backgroundColor: step.colors[0] },
                      ]}
                    >
                      <Text style={styles.stepNumberText}>{step.number}</Text>
                    </View>
                  </TouchableOpacity>

                  {/* Connecting Line */}
                  {index < steps.length - 1 && (
                    <View style={styles.connectingLine} />
                  )}
                </View>

                {/* Step Content Card */}
                <GlassCard style={styles.stepCard}>
                  <View style={styles.stepHeader}>
                    <Text style={styles.stepTitle}>{step.title}</Text>
                    <TouchableOpacity>
                      <Ionicons
                        name="document-text-outline"
                        size={20}
                        color="rgba(255, 255, 255, 0.6)"
                      />
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.stepDescription}>{step.description}</Text>

                  {/* Progress Indicator */}
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        {
                          width: `${(index + 1) * 25}%`,
                          backgroundColor: step.colors[0],
                        },
                      ]}
                    />
                  </View>
                </GlassCard>
              </View>
            ))}
          </View>

          {/* Complete Button */}
          <TouchableOpacity
            style={styles.completeButton}
            onPress={() => router.push("/dashboard")}
          >
            <View
              style={[styles.completeGradient, { backgroundColor: "#A8E6CF" }]}
            >
              <Ionicons name="checkmark-circle" size={24} color="#FFFFFF" />
              <Text style={styles.completeButtonText}>Complete Setup</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a1a",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  headerTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 1.5,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  timeline: {
    paddingLeft: 10,
  },
  stepContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  stepNumberContainer: {
    alignItems: "center",
    marginRight: 16,
  },
  stepNumber: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  stepNumberText: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  connectingLine: {
    width: 2,
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    marginTop: 8,
    marginBottom: -20,
  },
  stepCard: {
    flex: 1,
    marginTop: 6,
  },
  stepHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  stepTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    flex: 1,
  },
  stepDescription: {
    fontSize: 13,
    color: "rgba(255, 255, 255, 0.7)",
    lineHeight: 20,
    marginBottom: 16,
  },
  progressBar: {
    height: 6,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 3,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 3,
  },
  completeButton: {
    marginTop: 20,
  },
  completeGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    borderRadius: 28,
    gap: 10,
    shadowColor: "#A8E6CF",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  completeButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
