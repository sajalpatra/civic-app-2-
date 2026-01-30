import React from "react";
import { View, ViewStyle, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
}

/**
 * GlassCard - Glassmorphic card component
 * Features: semi-transparent background, blur effect, soft borders
 */
export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = 40,
}) => {
  return (
    <View style={[styles.container, style]}>
      <BlurView
        intensity={intensity}
        tint="dark"
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.content}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "rgba(255, 255, 255, 0.08)", // Semi-transparent white
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.12)", // Soft border
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 10,
  },
  content: {
    position: "relative",
    zIndex: 1,
    padding: 20,
  },
});
