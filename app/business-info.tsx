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
import { GradientBlob } from "../components/GradientBlob";
import { GlassCard } from "../components/GlassCard";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

const { width } = Dimensions.get("window");

/**
 * Business Info Dashboard Screen
 * Features:
 * - Glass cards for different sections (Target, Calendar, Social Media)
 * - Small gradient circles as icons
 * - Calendar grid with gradient month indicators
 * - Social media icon placeholders
 */
export default function BusinessInfoScreen() {
  const months = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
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
        style={{ top: 200, left: -80 }}
        blur
      />
      <GradientBlob
        size={260}
        colors={["#A8E6CF", "#56C596"]}
        style={{ bottom: -60, right: -70 }}
        blur
      />

      <SafeAreaView style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>YOUR BUSINESS INFO</Text>
          <TouchableOpacity>
            <Ionicons name="settings-outline" size={24} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Business Name Input */}
          <GlassCard style={styles.inputCard}>
            <Text style={styles.inputLabel}>Business Name</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputPlaceholder}>
                Enter your business name
              </Text>
            </View>
          </GlassCard>

          {/* Target Section */}
          <GlassCard style={styles.card}>
            <Text style={styles.cardTitle}>TARGET</Text>
            <View style={styles.targetContainer}>
              {/* Target Icons */}
              <View style={styles.targetIcon}>
                <View
                  style={[styles.circleIcon, { backgroundColor: "#42A5F5" }]}
                />
                <Ionicons
                  name="person"
                  size={18}
                  color="#FFFFFF"
                  style={styles.iconSymbol}
                />
              </View>
              <View style={styles.targetIcon}>
                <View
                  style={[styles.circleIcon, { backgroundColor: "#C44569" }]}
                />
                <Ionicons
                  name="flame"
                  size={18}
                  color="#FFFFFF"
                  style={styles.iconSymbol}
                />
              </View>
              <View style={styles.targetIcon}>
                <View
                  style={[styles.circleIcon, { backgroundColor: "#56C596" }]}
                />
                <Ionicons
                  name="trending-up"
                  size={18}
                  color="#FFFFFF"
                  style={styles.iconSymbol}
                />
              </View>
              <TouchableOpacity style={styles.addButton}>
                <Ionicons name="add" size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </GlassCard>

          {/* Calendar Section */}
          <GlassCard style={styles.card}>
            <Text style={styles.cardTitle}>CALENDAR</Text>
            <View style={styles.calendarGrid}>
              {months.map((month, index) => (
                <View key={month} style={styles.monthItem}>
                  <Text style={styles.monthText}>{month}</Text>
                  {index < 6 && (
                    <View
                      style={[
                        styles.monthIndicator,
                        {
                          backgroundColor:
                            index % 3 === 0
                              ? "#C44569"
                              : index % 3 === 1
                              ? "#FF8E53"
                              : "#56C596",
                        },
                      ]}
                    />
                  )}
                </View>
              ))}
            </View>
          </GlassCard>

          {/* Social Media Section */}
          <GlassCard style={styles.card}>
            <Text style={styles.cardTitle}>YOUR SOCIAL MEDIA</Text>
            <View style={styles.socialContainer}>
              <View
                style={[styles.socialCircle, { backgroundColor: "#42A5F5" }]}
              />
              <View
                style={[styles.socialCircle, { backgroundColor: "#C44569" }]}
              />
              <View
                style={[styles.socialCircle, { backgroundColor: "#FF8E53" }]}
              />
              <View
                style={[styles.socialCircle, { backgroundColor: "#56C596" }]}
              />
            </View>
          </GlassCard>

          {/* Next Button */}
          <TouchableOpacity
            style={styles.nextButton}
            onPress={() => router.push("/roadmap")}
          >
            <View style={[styles.nextGradient, { backgroundColor: "#FF6B9D" }]}>
              <Text style={styles.nextButtonText}>Next</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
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
  inputCard: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.6)",
    letterSpacing: 1,
    marginBottom: 12,
  },
  inputContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  inputPlaceholder: {
    color: "rgba(255, 255, 255, 0.4)",
    fontSize: 14,
  },
  card: {
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 11,
    fontWeight: "700",
    color: "rgba(255, 255, 255, 0.8)",
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  targetContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  targetIcon: {
    position: "relative",
    width: 48,
    height: 48,
  },
  circleIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    shadowColor: "#FF6B9D",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  iconSymbol: {
    position: "absolute",
    top: 15,
    left: 15,
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  monthItem: {
    width: (width - 100) / 5,
    alignItems: "center",
  },
  monthText: {
    fontSize: 10,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.7)",
    marginBottom: 6,
  },
  monthIndicator: {
    width: 32,
    height: 20,
    borderRadius: 10,
  },
  socialContainer: {
    flexDirection: "row",
    gap: 12,
  },
  socialCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  nextButton: {
    marginTop: 20,
  },
  nextGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 28,
    gap: 8,
    shadowColor: "#FF6B9D",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  nextButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});
